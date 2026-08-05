## Required independent review of the first complete plan

> Historical review record: this section and Review Findings 1-7 describe the
> original first-plan episode. The owner-directed material revision recorded in
> `Feedback Item 1` substantively recreates the plan, so the earlier readiness
> result is superseded for execution eligibility. It remains durable evidence
> and does not satisfy the fresh Plan Review now required for the corrected
> checkpoint.

- **Classification:** `required`.
- **Reason:** The plan changes cross-cutting review ownership, six lifecycle
  contracts, shared standards, reviewer isolation, correction return paths,
  later-plan compatibility, and evidence and acceptance routing. An unresolved
  defect could materially affect architecture, authority, sequence,
  dependencies, proof, acceptance, or a difficult-to-recover distributed
  procedure.
- **Trigger:** autonomous Change Initiate review under the current accepted
  baseline. This is not direct owner-requested Plan Review under the future
  design.
- **Reviewed checkpoint:** Git baseline
  `4b520ba7053a5847c1af92aed59cd782ad3b36e3` plus the frozen SHA-256 manifest
  below. All packet files matched before and after review.
- **Concurrent state:** Repository `HEAD` advanced during review to
  `e137aa40d2733ed7ab355f2238619cca652775d4` through predecessor correction
  and review commits. The target plan did not drift. Requalification found
  Review Finding 3 and the later point-form correction resolved, both human
  acceptances passed, and predecessor completion temporarily paused after
  partial accepted-spec synchronization. It then recovered and completed at
  `5c4ab5d80c5cf8d6c85d76d99c9fb812d23b233b`; item 6 is Done, the predecessor
  is archived, and item 7 is Ready.
- **Reviewer:** one context-isolated, read-only GPT-5 reviewer with high
  reasoning as reported by the review result. It inherited no planning
  conversation and had no write authority.
- **Packet:** every file under this change root; roadmap item 7, support brief,
  and maintained flowchart; Governance and applicable standards and lifecycle
  skills; the six accepted lifecycle specifications and governed-work; current
  predecessor design, findings, evidence, and history; pending installation
  and exploration overlap evidence; Git scope; and OpenSpec status, Apply
  instructions, and strict validation.
- **Limitations:** No Mermaid renderer was installed, so the diagrams received
  structural and prose-to-flow comparison rather than visual render proof.
  The predecessor's concurrent completion was not final and its accepted-spec
  synchronization remains unrelated dirty work. Target and all-item strict
  validation passed for the frozen packet.
- **Reviewer verdict:** `Ready after corrections`.
- **Correction route:** embedded Change Update inside Initiation. Reviewer
  output supplied the only independent-review round; no finding may trigger
  another reviewer.

### Frozen packet manifest

- `aaab1efc65ce3b56fbc0b9d37a5389df7eca4b46c3ac11725c22c732283a16d9`
  `.openspec.yaml`
- `ef072c8f9a83bad92e91f772bab37a019a76f298e3aca9f3454127398a20ec1f`
  `design.md`
- `75570a7e95edb0fc9141c4637406132690521c5edf26478a5022d47646285ce0`
  `proposal.md`
- `7721d55ce98b12e2a0bd5902aec819985598040161f7eb58265dfab71628abe8`
  `specs/change-execution/spec.md`
- `d83284b3f42359bbf78342a3d47c16ea0c486d9bf838c1f3cb02be80ff7dc88b`
  `specs/change-initiation/spec.md`
- `a116a38ec449f8322e535675ee897d844caa48583bf59f545b75aac74d861c15`
  `specs/change-review/spec.md`
- `5e520c318386240f728d4fae737b02df1710135dc3b15647669880afe0ff9fa3`
  `specs/change-update/spec.md`
- `bea7fd30096390648e55228a1f7f4d470d7c807441a50331379552dd07f941ed`
  `specs/governed-review/spec.md`
- `11a8745aae33126c22b1335204f3baec449cebc8a4b12af1f88506f1912ac1fc`
  `specs/governed-work/spec.md`
- `052591530c163fcd8918d2e4c6cb108e468e8ccdc6ba2190dee2dba0443f1e4d`
  `specs/plan-review/spec.md`
- `a85672aced12caa52c78f99acc4b1d82844495929ba4519ba79e5156691cdece`
  `tasks.md`

## Review Finding 1: Select initial or bounded Plan Review from the prior checkpoint

- **Category:** Blocking.
- **Finding:** Delivery-time plan remediation was routed unconditionally to
  bounded Plan Review even though this bootstrap plan cannot have a checkpoint
  from a gate that does not exist yet.
- **Evidence and effect:** The design acknowledged the bootstrap exception,
  and Change Update already distinguished prior-checkpoint states, but the
  governed-review and Change Review deltas and delivery flowchart contradicted
  that route. Implementations could not satisfy both contracts and could label
  an initial review bounded without a baseline.
- **Governing disposition:** `accept`.
- **Correction:** The proposal evidence cases, governed-review, Change Review,
  Change Update, and Change Execute deltas, design prose, delivery flowchart,
  risks, and tasks now require initial Plan Review when no applicable
  plan-review checkpoint exists and bounded Plan Review when one does.
- **Affected-surface set:** proposal; design decisions, Change Review
  flowchart, risks, and proof; governed-review, plan-review, change-review,
  change-update, and change-execution deltas; tasks; route validation; and this
  record.
- **Status:** Corrected through embedded Change Update; validation recorded
  below.

## Review Finding 2: Keep the canonical standards inventory accurate

- **Category:** Should fix.
- **Finding:** Deleting `feedback-and-corrections.md` and adding
  `review-and-response.md` would make the support brief's accepted-baseline
  standards inventory factually stale.
- **Evidence and effect:** The brief currently names eleven standards,
  including the removed standard and not the new standard. The plan originally
  excluded every roadmap support write, so implementation could not close the
  documentation contradiction.
- **Governing disposition:** `accept` for the accuracy defect and narrow
  factual remedy. No roadmap strategy change is authorized.
- **Correction:** The proposal, documentation plan, implementation write set,
  migration, and tasks now include only the `Standards model` count and
  filename inventory in the V1 support brief. Roadmap outcome, sequence,
  status, proof, and maintained flowchart remain read-only.
- **Affected-surface set:** proposal; design documentation plan, write set,
  migration, proof, and boundaries; tasks; the later exact support-brief
  inventory passage; scope and link checks; and this record.
- **Status:** Corrected through embedded Change Update; validation recorded
  below.

## Review Finding 3: Define declined recommended review

- **Category:** Should fix.
- **Finding:** The plan preserved autonomous `recommended` classification but
  defined only an accepted-recommendation route.
- **Evidence and effect:** Without a declined route, an owner could not predict
  whether decline blocks, launches a reviewer, or is mislabeled `not needed`.
- **Governing disposition:** `accept`.
- **Correction:** Governed Review and Plan Review now record a declined
  recommendation as the distinct nonblocking result `declined`, launch no
  reviewer, and return through the stable-plan gate. The Plan Review flowchart
  and task evidence cover accepted and declined choices.
- **Affected-surface set:** governed-review and plan-review deltas; Plan Review
  design flowchart; proposal evidence; tasks; route checks; and this record.
- **Status:** Corrected through embedded Change Update; validation recorded
  below.

## Review Finding 4: Split owner-response re-entry edges

- **Category:** Should fix.
- **Finding:** All three change-local diagrams sent every owner response back
  to assessment even though the prose and canonical roadmap flowchart send an
  exact approval or decision directly to Governance authority qualification.
- **Evidence and effect:** The diagrams obscured Governance ownership and
  disagreed with the settled re-entry contract.
- **Governing disposition:** `accept`.
- **Correction:** Every diagram now sends exact approval or decision to the
  Governance authority node, changed Direction, decline, or deferral to shared
  assessment, and unresolved input back to the stop.
- **Affected-surface set:** all three Mermaid diagrams, route checks, and this
  record.
- **Status:** Corrected through embedded Change Update; validation recorded
  below.

## Review Finding 5: Describe the predecessor checkpoint truthfully

- **Category:** Should fix.
- **Finding:** The frozen design called the intake shape final at baseline
  `4b520ba7` while that commit introduced a blocking finding.
- **Evidence and effect:** The claim contradicted the predecessor findings and
  later correction history. Subsequent concurrent work resolved the finding
  and acceptances but left completion partially synchronized.
- **Governing disposition:** `accept`.
- **Correction:** Proposal, context, roadmap trace, migration, tasks, risks,
  and open questions distinguish the pre-correction baseline, provisional
  corrected review checkpoint `e137aa4`, temporary partial completion state,
  and final accepted and archived completion checkpoint `5c4ab5d`.
- **Affected-surface set:** proposal; design context, roadmap trace, migration,
  risks, and open questions; tasks; dependency and overlap validation; and this
  record.
- **Status:** Corrected through embedded Change Update; the dependency gate now
  passes and item 7 is Ready.

## Review Finding 6: Bound the mutation trigger to reviewed claims

- **Category:** Should fix.
- **Finding:** “Every mutation” could include ordinary review-record writes and
  recursively require correction review.
- **Evidence and effect:** The broad controlling phrase conflicted with the
  no-recursive-review goal even though one scenario referred only to plan or
  delivery mutation.
- **Governing disposition:** `accept`.
- **Correction:** The proposal, governed-review requirement, and design now
  trigger bounded review only when a reviewed plan, delivery, or evidence
  dependency changes and invalidates an affected review claim. Ordinary
  review-owned record and checkpoint writes are excluded unless they change
  reviewed evidence.
- **Affected-surface set:** proposal; governed-review delta; design correction
  contract, scenarios, terminology checks, and this record.
- **Status:** Corrected through embedded Change Update; validation recorded
  below.

## Review Finding 7: Assign autonomous classification consistently

- **Category:** Should fix.
- **Finding:** The proposal assigned review classification to Initiation while
  the design and delta specifications assign it to Plan Review.
- **Evidence and effect:** The capability summary could drive implementation
  back toward the ownership split this change removes.
- **Governing disposition:** `accept`.
- **Correction:** The proposal now says Initiation freezes the complete plan
  and packet dependencies and Plan Review owns autonomous classification.
- **Affected-surface set:** proposal capability summary, coherence checks, and
  this record.
- **Status:** Corrected through embedded Change Update; validation recorded
  below.

## Historical correction validation and superseded readiness

- **OpenSpec:** `openspec validate unify-governed-review --strict` passes.
  `openspec validate --all --strict` passes all 13 current items with zero
  failures. Upstream Apply instructions report all 31 tasks pending and state
  `ready`.
- **Flowcharts:** All three Mermaid blocks have matched fences and agree with
  the conditional initial/bounded Plan Review routes, split owner-response
  edges, and human/AI feedback source rules in the delta specifications and
  canonical roadmap flowchart. No Mermaid renderer is installed, so visual
  rendering remains an execution proof obligation and current limitation.
- **Documentation and roadmap trace:** All three relative design links
  resolve. The exact support-brief inventory correction is present in the
  documentation plan, write set, tasks, and proof. The accepted and archived
  predecessor checkpoint `5c4ab5d` is recorded consistently; roadmap item 6 is
  Done, item 7 is Ready, and no planning artifact requests another roadmap
  mutation.
- **Structure and scope:** All seven proposal capabilities have delta files;
  all twelve modified requirement names match the final accepted
  specifications; all 12 change-local files decode as strict UTF-8 and contain
  no trailing whitespace; all 31 delivery tasks use the required checkbox
  format; and Git shows only this untracked change root.
- **Owner decisions:** None. Every finding has one standards- and
  roadmap-determined correction within the authorized planning outcome.
- **Historical result:** All accepted review corrections were coherent and
  strict-valid. The plan is Apply-ready at the initiation gate and awaits its
  exact `initiate:` checkpoint.

## Feedback Item 1: Make review automatic, proportional, two-stage, and authority-aware

- **Source and classification:** Owner Feedback followed by qualified owner
  Direction. The input is strategic and materially changes lifecycle
  sequencing, review mode, review rigor, Roadmap Develop behavior, Explore
  composition, and bounded-correction authority.
- **Stage 1 input:** The owner required automatic review after every Roadmap
  Develop, Change Initiate, Change Update, and Change Execute mutation;
  mandatory context-independent review for every new roadmap, first complete
  plan, and first completed delivery; bounded later review only over the
  mutation and directly affected context; renewed independence for widespread
  or substantively recreated results; proportional rigor for every Plan
  Review; adversarial Plan Review access to read-only OpenSpec Explore;
  parallel two-stage Plan Review and Change Review wrappers; equivalent intake
  and disposition for human and AI review input; and automatic bounded
  correction under already-qualified presiding-workflow authority.
- **Strategic review input:** A context-isolated, read-only roadmap reviewer
  assessed checkpoint `2d1d21daf55e075696e5cfd4701bf909553b0a48` and returned
  `Decision required`. It identified the missing roadmap-development delta,
  episode-convergence ambiguity, source/authority ambiguity, proportional-
  rigor and Explore boundaries, and pending-plan migration needs. It also
  surfaced the human-judgment question whether first-result review must remain
  universal despite its cost.
- **Stage 2 governing disposition:** `accept` the architecture and all bounded
  reviewer corrections. The owner resolved the judgment in favor of mandatory
  first-result isolation with proportional rigor. Findings remain advisory;
  they grant no authority. The governing workflow may route bounded
  corrections only under separately qualified presiding-workflow authority.
- **Authorized workflow sequence:** Roadmap Develop first, then Change Update,
  then stop at a fresh Plan Review. Roadmap Develop checkpoint
  `4b5ce79c0a006dda95849de1b92444af26204408` records the revised strategy,
  isolated review disposition, owner judgment, and pending-plan migration.
- **Exact override:** The owner expressly waived Change Update's existing-
  artifacts-only prerequisite only for
  `openspec/changes/unify-governed-review/specs/roadmap-development/spec.md`.
  No other missing artifact or path is authorized. The recorded risk is schema
  drift; mitigation is the one-file limit, coherent reconciliation across the
  complete plan, strict validation, and a fresh independent Plan Review.
- **Correction:** Proposal, design, tasks, seven existing delta specifications,
  and this record are reconciled; the authorized roadmap-development delta is
  added. Evidence labels `Automated Evidence 1-3` and `Human Acceptance 1-2`
  remain stable while their checks now cover the revised claims.
- **Affected-surface set:** all planning artifacts under this change root,
  including eight delta capabilities; the future shared standard; Governance,
  operations, planning/exploration, six affected operational skills, kit README,
  factual support-brief standards inventory, execution evidence, automatic
  fresh Change Review, and later requalification of the two pending plans.
- **Correction identity:** `substantively recreated result`. The prior
  independent-review episode is closed for readiness purposes because the
  mutation changes core review triggers, authority, roadmap behavior, plan
  rigor, Explore composition, implementation paths, tests, and acceptance.
- **Validation:** `openspec validate unify-governed-review --strict` passes;
  `openspec validate --all --strict` passes all 13 current items; upstream
  Apply instructions discover eight delta capabilities and 37 pending tasks
  in state `ready`; all 13 change-local files decode as strict UTF-8; relative
  links and Mermaid fence structure pass; and `git diff --check` passes. No
  Mermaid renderer is installed, so rendered syntax remains an execution proof
  obligation.
- **Resolution checkpoint:** Change Update completed at
  `d535260d7a128968c4c5786aefa587cbc7748aed`. The later owner direction in
  `Feedback Item 2` supersedes that checkpoint for Plan Review readiness.

## Feedback Item 2: Add manual review, complete impact assessment, and acceptance parity

- **Source and classification:** Owner Feedback followed by explicit Direction
  to proceed. This is a material complete-plan correction within roadmap item
  7; it does not change the roadmap objective, sequence, or outcome.
- **Stage 1 input:** The owner clarified that humans may manually trigger
  roadmap, plan, or completed-delivery review; such review may generate
  findings and recommendations but, without separate workflow authority,
  cannot implement them without human approval. The owner also identified that
  Stage 2 must preserve the existing `impact assessment` method used to test
  protected approved meaning, form disposition recommendations, determine
  authority, and produce the affected-surface set. Finally, the owner proposed
  acceptance parity: Plan Review should summarize planned human acceptance
  gates and invite feedback, while Change Review retains delivery-time
  acceptance resolution.
- **Evidence and assessment:** The accepted
  `feedback-and-corrections.md#reconcile-the-impact` procedure already requires
  concern identification, protected-decision recovery, evidence inspection,
  complete consequence tracing, correction classification, one governing
  recommendation, authority and owner-decision analysis, and an exact affected-
  surface set. Because this change deletes that standard, Stage 2 must migrate
  the whole method or lose a required authority input. The accepted Change
  Review specification already owns independent Automated Evidence
  verification, acceptance readiness, presentation of remaining Human
  Acceptance labels, guided or combined owner response, and truthful results.
  The accepted plan contract defines those labels before delivery, but the
  revised Plan Review did not yet require an owner-facing preview.
- **Stage 2 governing disposition:** `accept`. Add eligible human-triggered
  review alongside automatic mutation review; make review permission distinct
  from mutation authority; name Stage 2 `impact assessment and disposition`
  and migrate the complete procedure; require a governing recommendation,
  correction class, affected-surface set, authority result, and route; require
  Plan Review to assess and preview planned Automated Evidence and Human
  Acceptance without recording acceptance; and preserve Change Review as the
  owner that verifies actual Automated Evidence and resolves Human Acceptance
  after delivery.
- **Authority:** The owner's `please proceed` authorizes this exact planning
  correction. It grants no implementation, review, acceptance, completion,
  roadmap, or external authority.
- **Correction route:** Standalone Change Update over existing proposal,
  design, tasks, delta specifications, and this record; then strict validation,
  an `update:` checkpoint, and return to the still-required fresh Plan Review.
- **Affected-surface set:** proposal; design decisions, diagrams,
  documentation plan, risks, and migration; governed-review, governed-work,
  roadmap-development, plan-review, and change-review deltas; implementation
  task routes and proof cases; future review-and-response standard; Roadmap
  Develop, Plan Review, Change Review, owner guidance, records, Automated
  Evidence and Human Acceptance handling; and this durable record. Change
  initiation, mutation-return mechanics, roadmap strategy, implementation,
  accepted specifications, and pending changes remain unchanged.
- **Evidence-label disposition:** Stable labels `Automated Evidence 1-3` and
  `Human Acceptance 1-2` remain unchanged. Their checks and observations are
  expanded to prove manual trigger authority, complete Stage 2 impact
  assessment, Plan Review acceptance preview, and Change Review acceptance
  resolution; no acceptance claim is added or removed.
- **Correction identity:** `substantively recreated result` relative to
  `d535260` because the correction affects shared trigger, assessment,
  authority, wrapper, proof, and acceptance contracts. No fresh Plan Review
  has begun, so the final corrected checkpoint remains the single target for
  the already-required fresh independent episode.
- **Validation:** `openspec validate unify-governed-review --strict` passes;
  `openspec validate --all --strict` passes all 13 current items; upstream
  Apply instructions discover eight delta capabilities and 39 pending tasks
  in state `ready`; all 13 change-local files decode as strict UTF-8; relative
  links and four Mermaid fence pairs pass; exact Change Update scope and
  `git diff --check` pass. No Mermaid renderer is installed, so rendered syntax
  remains an execution proof obligation.
- **Current status:** The correction is coherent and strict-valid; its Change
  Update checkpoint is pending. That final checkpoint remains subject to one
  fresh context-independent Plan Review before execution.

## Feedback Item 3: Unify isolated-agent model and reasoning configuration

- **Source and classification:** Owner Feedback followed by explicit Direction
  to mutate the plan. This is a material complete-plan correction within
  roadmap item 7. The owner also supplied an exact override to create only the
  missing documentation-management delta required for coherent capability
  ownership.
- **Stage 1 input:** The owner asked how model and reasoning selections for
  independent reviewers are configured, requested the same configuration
  surface for documentation fresh-reader subagents, and required the design to
  allow future Pi Agent or other harness profiles while accepting Codex-only
  support in this delivery.
- **Evidence and assessment:** Current planning guidance embeds a Codex
  independent-review recommendation (`gpt-5.6-sol`, medium or high reasoning),
  while the accepted documentation contract separately asks for the fastest,
  lowest-cost suitable reader without naming a model. Roadmap Develop, Plan
  Review, Change Review, Change Execute, and Manage Documentation launch or
  consume isolated agents but have no common selector, fallback, validation,
  or requested-versus-actual record contract. Embedding another selector in
  each consumer would increase drift and require workflow rewrites for another
  harness. A stable semantic-profile layer plus additive harness mappings
  resolves that gap without making profile selection a source of authority.
- **Stage 2 governing disposition:** `accept`. Add one declarative
  `.openspec-kit/config/isolated-agent-profiles.json` surface and a canonical
  shared interface for `independent-review` and `fresh-reader`; keep their
  minimum capability and escalation distinct; initially map only Codex;
  require explicit fallback and truthful effective-configuration records; and
  preserve documentation ownership of reader packet, rubric, triggers, and
  comment handling. Permit future Pi Agent and other mappings through the same
  schema without implementing or claiming those adapters now.
- **Authority:** The owner's direction authorizes this exact planning
  correction. The owner expressly overrides Change Update's existing-file
  restriction only for
  `openspec/changes/unify-governed-review/specs/documentation-management/spec.md`.
  It grants no implementation, review, acceptance, completion, roadmap,
  external, or other artifact-creation authority.
- **Override impact and control:** Creating the one delta risks capability-
  ownership or schema drift. The correction limits creation to the exact path,
  adds only a new requirement rather than rewriting accepted documentation
  semantics, retains editorial ownership in `documentation-management`, and
  centralizes only the common profile interface and harness mapping.
- **Correction route:** Standalone Change Update over the existing proposal,
  design, tasks, affected deltas, and this record plus the one authorized new
  delta; then strict validation, an `update:` checkpoint, and return to the
  still-required fresh Plan Review.
- **Affected-surface set:** proposal; design decisions, documentation plan,
  implementation write set, risks, and migration; governed-review,
  governed-work, roadmap-development, plan-review, change-review, and new
  documentation-management deltas; task routes and proof cases; future shared
  standard and profile configuration; documentation standard and guidance;
  Roadmap Develop, Plan Review, Change Review, Change Execute, Manage
  Documentation; owner orientation; evidence; and this durable record.
  Roadmap strategy, implementation, accepted specifications, pending changes,
  archives, and generated `.codex/skills/` remain unchanged.
- **Evidence-label disposition:** Stable labels `Automated Evidence 1-3` and
  `Human Acceptance 1-2` remain unchanged. Automated Evidence 1 expands to
  cover semantic-profile selection, Codex mappings, escalation, fallback,
  requested-versus-actual records, schema validation, and one non-enabled
  future-harness mapping shape. No acceptance claim is added or removed.
- **Correction identity:** `substantively recreated result` relative to
  `204e274` because the correction adds a cross-cutting configuration and
  capability contract, new implementation surfaces, and new proof cases. No
  fresh Plan Review has begun, so this corrected checkpoint remains the single
  target for the mandatory independent episode.
- **Validation:** `openspec validate unify-governed-review --strict` passes;
  `openspec validate --all --strict` passes all 13 current items; upstream
  Apply instructions discover nine delta capabilities and 44 pending tasks in
  state `ready`; all 14 change-local files decode as strict UTF-8; relative
  Markdown link targets, the versioned JSON example, four Mermaid fence pairs,
  exact 10-path Change Update scope, and `git diff --check` pass. No Mermaid
  renderer is installed, so rendered syntax remains an execution proof
  obligation.
- **Current status:** The correction is coherent and strict-valid; its Change
  Update checkpoint is pending. The result cannot enter execution before its
  fresh context-independent Plan Review.

## Feedback Item 4: Add bidirectional roadmap alignment to Change Review

- **Source and classification:** Owner Direction during the authorized Change
  Update. This is a material refinement of Change Review scope within roadmap
  item 7 and does not authorize roadmap, implementation, review, or acceptance
  mutation.
- **Stage 1 input:** For roadmap-driven changes, the owner requires Change
  Review to assess whether the approved change and delivered result remain
  aligned with the roadmap and whether new delivery evidence instead means the
  roadmap must change. Material alignment corrections may need coordinated
  changes to protected meaning in both the roadmap and the change.
- **Evidence and assessment:** Existing Stage 2 impact assessment already
  traces roadmap consequences and routes strategic correction to Roadmap
  Develop, but Change Review did not explicitly qualify the roadmap item and
  trace as review input or require bidirectional alignment. Treating only the
  change as mutable could preserve a stale roadmap; treating only the roadmap
  as authoritative could force an obsolete plan. Review must identify one
  aligned recommended end state while preserving separate owners and
  authorities for strategy, planning, and delivery.
- **Stage 2 governing disposition:** `accept`. For each roadmap-driven change,
  include roadmap meaning and trace in Change Review; assess roadmap-to-change
  and evidence-to-roadmap alignment; classify roadmap, plan, and delivery
  corrections separately; and, when both roadmap and plan meaning must change,
  record one coordinated impact assessment, recommended end state, affected-
  surface set, authority needs, dependency order, and review returns.
- **Authority and route:** Change Review remains read-only. Strategic mutation
  routes to Roadmap Develop; dependent plan mutation routes to Change Update
  and automatic Plan Review; delivery resumes through Change Execute only
  after both governed surfaces are stable and applicable authority is
  qualified. Roadmap Develop normally runs first when it changes the governing
  outcome or constraints. Multiple credible end states or uncertain ordering
  stop for owner judgment.
- **Affected-surface set:** proposal; Change Review design, documentation plan,
  risks, tasks, delta specification, owner guidance, shared Stage 2 contract,
  Automated Evidence 2, future Change Review skill and evidence records, and
  this durable record. Roadmap artifacts, accepted specifications,
  implementation, and pending changes remain unchanged.
- **Evidence-label disposition:** Stable labels remain unchanged. Automated
  Evidence 2 expands to cover aligned delivery, change drift, roadmap drift,
  and coordinated roadmap-plus-plan correction. Human Acceptance remains
  delivery-focused and is blocked until alignment corrections are stable.
- **Correction identity:** remains `substantively recreated result` relative
  to `204e274`; this addition expands review scope and lifecycle coordination
  inside the same not-yet-reviewed corrected plan.
- **Validation:** The strict OpenSpec, Apply discovery, UTF-8, relative-link,
  JSON example, Mermaid-fence, exact-scope, and diff checks recorded for
  Feedback Item 3 include this alignment correction and all nine deltas. The
  changed Change Review diagram has four balanced Mermaid diagrams overall;
  rendered syntax remains pending because no Mermaid renderer is installed.
- **Current status:** The correction is coherent and strict-valid; its Change
  Update checkpoint is pending. The result still requires one fresh context-
  independent Plan Review before execution.

## Owner-requested fresh Plan Review of corrected checkpoint `4a73aae`

- **Trigger:** `owner-requested` direct Plan Review.
- **Target:** complete pre-execution plan for `unify-governed-review`, V1
  roadmap item 7.
- **Reviewed checkpoint:**
  `4a73aaed7817b403340f345eb79557ed01e02e86` on `main`. The worktree was
  clean, OpenSpec reported every required planning artifact complete and
  Apply-ready, and all 44 execution tasks were unchecked.
- **Packet identity:** the reviewed commit plus the frozen SHA-256 manifest
  below. The packet included all planning artifacts, this record's prior
  history, roadmap and accepted-specification dependencies, current
  operational skills and shared standards, upstream Explore and Verify
  behavior, pending-change overlap state, OpenSpec status and Apply
  instructions, and Git history and scope.
- **Review depth:** a deep cross-boundary challenge of premise, ownership,
  lifecycle transitions, bootstrap feasibility, authority, convergence,
  upstream composition, proof, acceptance, and overlap. The plan's future
  named rigor tiers are not yet delivered and were not represented as active
  procedure.
- **Reviewer configuration:** one read-only Codex reviewer in an owner-
  confirmed fresh task that inherited no authoring conversation. The owner
  directed that no subagent be dispatched. The host did not expose the exact
  model or reasoning selector, so no `gpt-5.6-sol` or reasoning-level claim is
  made.
- **Permitted investigation:** repository-local read-only inspection and
  validation. No external research was needed because current local skills,
  accepted requirements, roadmap records, and Git established the material
  claims.
- **Limitations:** no Mermaid renderer is installed, so the four diagrams were
  checked structurally and against their prose and requirement routes rather
  than rendered. This is a plan review, so no delivery behavior or future
  profile selector was executed. Strict OpenSpec validation checks schema and
  structure but did not detect the semantic requirement conflicts below.
- **Reviewer verdict:** `Ready after corrections`.
- **Status:** actionable advisory findings are open. Plan Review grants no
  planning, roadmap, implementation, acceptance, or completion authority and
  stops at the separately qualified Change Update route.

### Frozen packet manifest

- `aaab1efc65ce3b56fbc0b9d37a5389df7eca4b46c3ac11725c22c732283a16d9`
  `.openspec.yaml`
- `146f7817b8c908bb4c1be3ef8a9023256b9caba19784bf44bb5d220d1036f4eb`
  `design.md`
- `3eff8af476be90be0b040673f61c537c6abbf4df4faed828dd5bb7fe60a9913c`
  `plan-review.md` before this review result
- `e86b7b6d9713b0a70992a6f448027e58eb827893c2bde268471b3cca6c0ba3d6`
  `proposal.md`
- `18b2b6b93ad9e37529ad2f3fec02df5dd917dce39b09f7c0779128cc14689247`
  `specs/change-execution/spec.md`
- `1d060301098213e84d691db065bb451095225b0cbe22aa49f75784803ea40767`
  `specs/change-initiation/spec.md`
- `23405250acff80b883e938fc05a8cba061117c8229b0831360d2300a6f1b024e`
  `specs/change-review/spec.md`
- `470bb8430e22903987730699d931e80c429283bcf248501aeaf676a16bc2ef4c`
  `specs/change-update/spec.md`
- `4b90326386ada19e54c32d080b5586de438943f91261a6a307ae3069675b7542`
  `specs/documentation-management/spec.md`
- `90f8563d609e3493cb98eb40311f12d4eebbc86cf39135aaa0ca38d12dac2ff4`
  `specs/governed-review/spec.md`
- `bcacefb76f96ab2c605fffa830ddc192af90602afb0e3bf1ab46ce85d5cc5e2a`
  `specs/governed-work/spec.md`
- `d09308234259032597a74e46be802d70cb66410c75b1e27d4f190a3d1026e989`
  `specs/plan-review/spec.md`
- `ad5ccefa65e26d3e60b870a50b8ee19333f699cc52dc84b4ccabe5a6fe9ce5bd`
  `specs/roadmap-development/spec.md`
- `485eadf82e9f56733e091caf9440e6bb389b062c74281dbddeca33dd9b2bffd2`
  `tasks.md`

### Supplied sources and dependency state

- V1 roadmap item 7, canonical support brief, maintained flowchart, and
  strategic review checkpoint
  `4b5ce79c0a006dda95849de1b92444af26204408`.
- Accepted `roadmap-development`, `plan-review`, `change-initiation`,
  `change-update`, `change-execution`, `change-review`, `governed-work`, and
  `documentation-management` specifications.
- Governance; architecture, change-boundary, planning and exploration,
  feedback and corrections, operations and handoffs, testing and evidence,
  documentation, and roadmap standards; and the distribution declaration.
- Current Roadmap Develop, Change Initiate, Plan Review, Change Update, Change
  Execute, Change Review, and Manage Documentation skills, plus installed
  upstream OpenSpec Explore and Verify Change skills.
- Accepted intake completion checkpoint
  `5c4ab5d80c5cf8d6c85d76d99c9fb812d23b233b`.
- `add-toolkit-installation` and `strengthen-project-exploration`, each still
  complete but unexecuted with zero completed delivery tasks.

## Review Finding 8: Reconcile retained accepted lifecycle requirements with automatic review

- **Category:** Blocking.
- **Affected claim:** Every roadmap, complete-plan, or completed-delivery
  mutation enters its owning review automatically, with Plan Review rather
  than Initiation owning complete-plan review.
- **Finding:** Several accepted requirements that remain effective are not
  modified by the deltas and still require the superseded ownership and
  separately invoked handoffs. In `change-initiation`, `Initiation creates the
  first complete plan and delegates later edits` still assigns autonomous
  review to Initiation, while `Initiation preserves the governed frame and
  protected plan meaning` still makes Initiation retain planning ownership
  through review classification and its existing review gate. In
  `change-update`, `Seamless correction proposal and approval` still lets a
  plan-only Update stop before review, and `Update interprets input and
  intended result` still describes a separately invoked next action. In
  `change-execution`, `Uninterrupted approved execution` and `Execution
  preserves the governed frame and material plan boundary` still require a
  stop before independently and separately invoked Change Review and
  explicitly forbid Execute from invoking review.
- **Evidence and consequence:** The new `governed-review` requirement,
  capability deltas, design, proposal, and tasks require the opposite
  automatic transitions. Strict OpenSpec validation passes because it does not
  resolve semantic contradictions across differently named requirements.
  Implementation could satisfy the new skills or the retained accepted
  requirements, but not both, leaving review ownership and execution
  eligibility indeterminate.
- **Suggested remedy:** Add coherent `MODIFIED` requirements for every retained
  initiation, update, and execution requirement above. Preserve unfinished-
  phase ownership and review-wrapper read-only boundaries, but replace the old
  autonomous-review and separate-invocation consequences with the new
  mutation-to-review handoff. In the Update delta, narrow `Every completed
  update` to every checkpointed plan mutation so a read-only no-change
  assessment does not require a nonexistent correction checkpoint or trigger
  review. Reconcile the affected design, tasks, route checks, and evidence
  cases.
- **Confidence:** High; the conflicting normative text is present in the
  current accepted specifications and absent from the corresponding delta
  modifications.
- **Status:** Open advisory finding; route to Change Update for governing
  assessment and the exact affected-surface set.

## Review Finding 9: Define a truthful bootstrap for the first automatic Change Review proof

- **Category:** Blocking.
- **Affected claim:** Automated Evidence 3, task 7.7, the design migration,
  and roadmap item 7 state that this change's completed execution will enter
  fresh Change Review automatically and thereby prove the new handoff.
- **Finding:** The Change Execute skill and accepted execution contract that
  will govern this change when execution starts require Execute to stop before
  independent review and require a separately invoked Change Review. Editing
  that skill during its own execution does not retroactively replace the
  procedure that qualified and governs the active action; repository state
  never activates a phase or successor. The plan already handled the same
  bootstrap fact for first-plan review through this separately invoked fresh
  Plan Review, but it does not handle it for first delivery review.
- **Evidence and consequence:** Current `.agents/skills/change-execute/SKILL.md`
  ends before review, forbids invoking it, and names separately invoked
  `change-review` as the next action. Current accepted Change Execution says
  the same. Therefore task 7.7 and Automated Evidence 3 cannot truthfully pass
  as written during this delivery, even if the delivered skill is correct.
  Treating a one-off override as a normal automatic handoff would not prove the
  claimed behavior.
- **Suggested remedy:** Record this delivery as the bootstrap exception:
  current Execute checkpoints and stops, then the owner separately invokes
  fresh Change Review. Reconcile the roadmap and support-brief primary proof
  through Roadmap Develop, then reconcile this plan through Change Update so
  the next eligible change, already identified as installation, supplies the
  first genuine automatic execution-to-review transition. Keep this change's
  post-execution review as valid fresh delivery review, but do not label its
  transport automatic.
- **Confidence:** High; this follows the currently governing skill stop,
  accepted execution requirements, and Governance's rule that repository
  state grants no phase or authority.
- **Status:** Open advisory finding; Change Update must assess the strategic
  proof consequence and route Roadmap Develop before dependent plan correction
  when required.

## Review Finding 10: Use one eligibility boundary for manual roadmap review

- **Category:** Should fix.
- **Affected claim:** Eligible owner-requested review uses one predictable
  lifecycle boundary and does not create competing review state.
- **Finding:** `governed-review` and the design limit manual roadmap review to
  a lifecycle-eligible stable or current roadmap, while the
  `roadmap-development` delta also permits a `pending strategic
  recommendation`. That pre-write target has no roadmap mutation or stable
  roadmap checkpoint and would still be followed by mandatory fresh review
  after the new roadmap is written.
- **Evidence and consequence:** The two requirements give Roadmap Develop
  different entry sets and leave the pending recommendation's mode, packet
  identity, record location, approval boundary, and relationship to mandatory
  post-write fresh review undefined. Implementations could reject the request,
  review it twice, or create a competing pre-write episode.
- **Suggested remedy:** Use the governed-review and design boundary of an
  eligible stable/current roadmap, or explicitly extend the shared contract
  with the pending-recommendation mode, checkpoint, record, approval, and
  post-write episode consequences. The first option is the smaller result and
  matches the rest of the corrected plan.
- **Confidence:** High for the inconsistency; medium for which eligible set the
  owner ultimately prefers.
- **Status:** Open advisory finding; route with the other plan feedback.

## Current review validation and result

- `openspec validate unify-governed-review --strict` passes.
- `openspec validate --all --strict` passes all 13 current changes and
  specifications with zero failures.
- Upstream Apply reports nine delta capabilities, 44 pending tasks, zero
  completed tasks, and state `ready`.
- The plan packet matches clean Git checkpoint `4a73aae`; no execution
  `findings.md` or `evidence.md` exists, and both overlapping pending plans
  remain unexecuted.
- All four Mermaid blocks have matching fences and were compared with their
  neighboring decisions and scenarios. Render validation remains unavailable.
- **Result:** `Ready after corrections`. Review Findings 8 and 9 block stable
  plan return; Review Finding 10 should be reconciled in the same correction.
  No Plan Review acceptance preview is opened while the plan remains unstable.

## Owner disposition and Change Update return

- **Authority:** On 2026-07-31 the owner explicitly approved the mutations
  proposed for Review Findings 8, 9, and 10.
- **Review Finding 8 disposition:** `Accept`. The change-initiation,
  change-update, and change-execution deltas now modify every retained
  lifecycle requirement that encoded superseded review ownership or a
  separately invoked steady-state handoff. Read-only and implementation-only
  Update assessments no longer invent a correction checkpoint or trigger
  Plan Review.
- **Review Finding 9 disposition:** `Accept`. Roadmap Develop first corrected
  the proof strategy at checkpoint
  `f7bcabdcdc2a211bb062942811c0fc6982e928c4`. This change's execution
  will checkpoint and stop under the currently installed contract, after
  which the owner separately invokes fresh Change Review. Installation is the
  first eligible genuine automatic execution-to-review proof.
- **Review Finding 10 disposition:** `Accept`. Manual roadmap review is now
  limited consistently to an eligible stable or current roadmap; a pending
  strategic recommendation is not a review target.
- **Affected planning surfaces:** `proposal.md`, `design.md`, `tasks.md`,
  `specs/change-initiation/spec.md`, `specs/change-update/spec.md`,
  `specs/change-execution/spec.md`, `specs/roadmap-development/spec.md`, and
  this review record. No implementation, accepted specification, pending
  plan, or additional roadmap surface changed in Change Update.
- **Correction identity:** `substantively recreated result`. The plan adds
  six complete normative lifecycle modifications and changes the real-use
  proof boundary, so the prior review is not an honest bounded baseline.
- **Invalidated claims:** the prior claims that this delivery could prove its
  own automatic execution-to-review transport, that all retained lifecycle
  requirements already agreed with the new handoffs, and that a pending
  strategic recommendation was an eligible manual roadmap-review target.
- **Preserved claims:** the intended result, automatic steady-state
  architecture, two-stage review model, reviewer read-only boundary,
  qualified correction authority, item sequence, dependencies, stable
  evidence and acceptance labels, and non-goals.
- **Validation:** `openspec validate unify-governed-review --strict` passes;
  `openspec validate --all --strict` passes all 13 current changes and
  specifications; `git diff --check` passes; the task ledger remains 44
  pending and zero complete. No Mermaid renderer is available, and this
  correction changes no Mermaid block.
- **Required return:** after validation and checkpoint, the corrected plan
  requires a separately invoked fresh Plan Review before execution.

## Change Update return for lifecycle-review ownership correction

- **Source and disposition:** Owner Direction accepted Feedback Item 5 and
  Review Findings 1-2 and authorized Roadmap Develop, complete-plan
  reconciliation, fresh Plan Review, execution, and fresh Change Review in
  sequence. Roadmap Develop returned a stable strategic result, including the
  owner-selected dedicated operational roadmap review record, at
  `cdf090bc9c8db5ab5033bceea272de2768564cd4`.
- **Intended result:** Unchanged roadmap item 7 outcome. Fresh Roadmap Develop
  review mode, Plan Review, and Change Review are each the isolated lifecycle-
  review context, own both stages plus review-record/checkpoint writes, and do
  not launch a nested reviewer. Reliable bounded corrections return to the
  same review episode; substantively recreated or unbounded results start one
  new fresh context after the prior episode closes.
- **Affected planning surfaces:** `proposal.md`, `design.md`, `tasks.md`, all
  directly affected delta specifications, this record, `findings.md`, and
  `evidence.md`. Stable labels and unrelated decisions are preserved.
- **Operational correction:** Change Review composes the installed Verify
  workflow using `openspec status --change <name> --json` followed by
  `openspec instructions apply --change <name> --json`, including applicable
  store selection and `--store` propagation. The delivery must exercise this
  real entry path.
- **Correction identity:** `substantively recreated result`. Review ownership,
  permissions, permitted writes, isolation, correction returns, roadmap mode,
  and operational proof change across the complete plan, so the prior plan-
  review episode is not an honest baseline.
- **Invalidated claims:** all claims that fresh review adds a nested read-only
  adviser, that the review owner cannot write its records/checkpoint, that a
  bounded correction returns merely to the main governance context, and that
  Change Review can request a `verify` artifact.
- **Preserved claims:** outcome, roadmap dependencies and sequence, two-stage
  assessment, proportional rigor, mutation/review separation, acceptance
  labels, non-goals, Codex selector, fresh-reader behavior, and bootstrap
  transport limitation.
- **Return:** Freeze and checkpoint this plan, then automatically enter one
  fresh isolated Plan Review workflow. Execution remains blocked until that
  workflow returns a stable reviewed plan.

## Fresh Plan Review of lifecycle-review ownership correction `47d085e`

- **Trigger and authority:** Authorized fresh Plan Review of the complete
  corrected plan at
  `47d085e1219430a1cb8c1091bad8d215f8b11254`. This review may inspect the
  frozen result, disposition findings, append this record, and create its
  exact review checkpoint. It has no roadmap, planning, delivery, evidence,
  acceptance, completion, push, or publication mutation authority.
- **Mode and episode:** Fresh independent review in one isolated Plan Review
  lifecycle context. This context owns Stage 1, Stage 2, this record, and the
  review checkpoint and launched no nested reviewer. The Change Update return
  identifies the plan as a `substantively recreated result`, so this is a new
  episode rather than a continuation of the superseded episode above.
- **Rigor:** `Deep challenge`. The correction is cross-cutting lifecycle-
  authority architecture with consequential interactions among three review
  owners, three mutation workflows, profile permissions, operational CLI
  composition, roadmap records, retained delivery evidence, and acceptance.
  The owner already selected the architecture and no unresolved credible
  premise alternative remains, so Adversarial premise review and Explore
  would add no proportional value.
- **Configuration:** Semantic profile `independent-review`; Codex harness;
  requested model `gpt-5.6-sol`; requested reasoning `high` for Deep
  challenge. The host did not expose the actual model or reasoning selector,
  so no actual-selector claim is made. No fallback or override was used.
- **Frozen packet:** The reviewed commit; every proposal, design, delta,
  task, and prior `plan-review.md` episode under this change; retained
  `findings.md` and `evidence.md`; roadmap item 7, its human-oriented support
  brief, maintained flowchart, and dedicated operational roadmap review
  record; accepted affected specifications; Governance and applicable shared
  standards; operational skills and isolated-agent profiles; upstream Verify
  instructions; OpenSpec status and Apply instructions; dependencies,
  overlap, Git history, and current worktree state.
- **Packet identity and overlap:** `HEAD` and the named frozen checkpoint were
  identical and the index and worktree were clean at entry. No concurrent or
  unrelated dirt overlapped the review record or evidence dependencies.

### Review Finding 11: The design still grants the review owner adviser-only permissions

- **Stage 1 input:** Review-workflow finding at `47d085e`, high confidence.
  The corrected proposal, deltas, shared contract, and installed profile make
  the fresh Plan Review, Change Review, or Roadmap Develop review-mode
  workflow the isolated owner of both stages, its review record, and its
  checkpoint. `design.md` nevertheless says the reviewer and wrapper remain
  read-only, says both profiles require read-only advisory behavior, and its
  JSON example still declares role `independent-reviewer` with permission
  `read-only`. Task 2.6 likewise describes a common read-only field rather
  than a role-scoped permission boundary.
- **Stage 2 assessment:** The stale design would permit an implementation to
  recreate the rejected owner-plus-adviser split or forbid the exact
  `plan-review.md`, `findings.md`, `evidence.md`, and review-checkpoint writes
  the corrected requirements require. Strict validation does not compare the
  prose example with the delta or delivered JSON.
- **Governing recommendation and disposition:** `accept`; blocking bounded
  correction. Preserve the selected architecture and replace only the stale
  role, purpose, permission, and advisory wording with lifecycle-review-owner
  and review-record-and-checkpoint-only semantics. Keep `fresh-reader`
  read-only and keep mutation of reviewed meaning and delivery forbidden.
- **Affected-surface set:** `design.md` decisions 6 and 13, its JSON example
  and profile-risk wording; `tasks.md` task 2.6; profile coherence checks; and
  directly affected validation and evidence obligations. The proposal,
  selected architecture, profile names, selectors, and stable evidence and
  acceptance labels remain unchanged.
- **Authority and route:** This exact correction is determined by the owner-
  selected architecture but is not authorized by this review-only request.
  Obtain exact Change Update authority, apply the bounded correction, and
  return it as `bounded episode continuation` to this same Plan Review context
  and episode.

### Review Finding 12: Same-episode return and symmetric source wording remain inconsistent

- **Stage 1 input:** Review-workflow finding at `47d085e`, high confidence.
  The `change-review` delta still says bounded remediation remains in the
  `main governance context` and preserves `isolated-review findings`; the
  `governed-review` delta still refers to `isolated-review input` and names
  parallel rather than symmetric handling; the design retains parallel-
  wrapper and fully read-only-wrapper wording; task 4.7 still asks to exercise
  isolated findings; and the `change-execution` delta contains the malformed
  normative phrase `SHALL SHALL enter Change Review Stage 1`.
- **Stage 2 assessment:** These are directly affected normative and planning
  surfaces, not harmless historical quotations. They conflict with the
  correction return recorded in this file: reliable bounded work returns to
  the same review context and episode, the review workflow forms its own
  findings, and review-owned record/checkpoint writes remain permitted.
- **Governing recommendation and disposition:** `accept`; blocking bounded
  correction. Reconcile the active deltas, design, and task wording to the
  symmetric two-stage, same-episode, no-nested-review model and repair the
  duplicated normative keyword without changing behavior.
- **Affected-surface set:** `design.md`; `tasks.md` task 4.7 and directly
  affected task 8 wording if needed; `specs/change-review/spec.md`,
  `specs/governed-review/spec.md`, and
  `specs/change-execution/spec.md`; focused stale-language, requirement,
  route, and write-boundary checks. Historical findings and review episodes
  retain their original wording.
- **Authority and route:** No planning mutation authority is present. Route
  the exact correction through Change Update and return it as `bounded episode
  continuation` to this same Plan Review context and episode.

### Review Finding 13: The store-handling proof is not executable on the installed CLI

- **Stage 1 input:** Review-workflow finding at `47d085e`, high confidence for
  the local environment and medium confidence for uninstalled store-enabled
  environments. `openspec status --change unify-governed-review --json` and
  `openspec instructions apply --change unify-governed-review --json` both
  succeed locally. The installed CLI reports version `1.1.1` and exposes
  neither the `store` command nor a `--store` option, while the generated
  upstream Verify skill reports generation by OpenSpec `1.6.0` and instructs
  conditional store discovery and propagation. The plan promises to preserve
  and exercise store handling without defining how this capability mismatch
  is detected or how its proof is reported truthfully.
- **Stage 2 assessment:** The local nearest-root verification path is
  executable, but a test that claims store propagation against this CLI would
  be false. Task wording alone does not establish the fail-closed or
  not-applicable result for a named store when the installed command lacks
  that feature.
- **Governing recommendation and disposition:** `accept`; blocking bounded
  operational-plan correction. Require Change Review to run status first and
  use the returned schema/context, then use `instructions apply`. Require
  store discovery and `--store` propagation only when a named or detected
  store and a capable CLI are actually present; otherwise fail closed for a
  store target and record the local-root result and exact limitation without
  claiming store proof.
- **Affected-surface set:** `design.md` Change Review composition, execution
  assumptions, and proof; `specs/change-review/spec.md`; `tasks.md` tasks 8.3
  and 8.4; proposal Automated Evidence 3 method and expected result as needed;
  the future Change Review skill; and delivery evidence for the real entry
  path. No upstream generated skill or CLI is an authorized write.
- **Authority and route:** No planning or upstream-tool mutation authority is
  present. Route the exact plan correction through Change Update and return
  it as `bounded episode continuation` to this same Plan Review context and
  episode. A CLI upgrade or generated-skill refresh would be a separate
  qualified outcome if later required.

### Review Finding 14: The strategic support brief still describes the rejected handoff

- **Stage 1 input:** Review-workflow finding at `47d085e`, high confidence.
  The human-oriented support brief's active per-action responsibility map says
  Execute stops before Change Review and says Review uses a fresh reviewer for
  first or substantively recreated results. Those are steady-state statements,
  not the preserved bootstrap exception. They contradict roadmap item 7's
  automatic handoff and its isolated lifecycle-review-owner architecture.
  The dedicated roadmap review record's final `Ready` verdict says the last
  ownership inconsistency was resolved, so that operational evidence is now
  incomplete for this newly identified directly affected passage.
- **Stage 2 assessment:** This is a bounded strategic-expression defect in a
  governing support surface. Leaving it unchanged would make the human
  strategy brief instruct the nested reviewer and separate steady-state
  handoff that the roadmap, change plan, and delivery are intended to remove.
- **Governing recommendation and disposition:** `accept`; blocking strategic
  correction. Roadmap Develop should update only the stale per-action handoff
  and reviewer wording, check directly related roadmap/flowchart language,
  and append the new review result to the dedicated operational roadmap review
  record rather than moving operational history into the brief. Preserve item
  7's outcome, `Active` status, dependencies, sequence, bootstrap exception,
  and next-action meaning.
- **Affected-surface set:**
  `roadmaps/openspec-governance-kit-v1-brief.md`,
  `roadmaps/openspec-governance-kit-v1-review.md`, and only directly affected
  wording in `roadmaps/openspec-governance-kit-v1-roadmap.md` or the maintained
  flowchart if Roadmap Develop verifies another live contradiction. After the
  strategic checkpoint is stable, reconcile the plan's roadmap checkpoint and
  dependent wording through Change Update.
- **Authority and route:** This review has no roadmap mutation authority.
  Obtain exact Roadmap Develop authority, freeze and review the strategic
  correction under Roadmap Develop's own mode/episode rules, then route the
  dependent bounded plan reconciliation through Change Update back to this
  same Plan Review episode.

### Review Finding 15: Human Acceptance timing can be mistaken for this pre-delivery review

- **Stage 1 input:** Review-workflow finding at `47d085e`, high confidence.
  `Human Acceptance 1` and `Human Acceptance 2` retain stable labels and useful
  owner-visible claims, but both state timing only as `After independent
  review`. This plan now contains a pre-delivery fresh independent Plan Review
  and a later fresh Change Review. The shared requirements explicitly forbid
  Plan Review from resolving Human Acceptance and reserve it for Change Review
  after Automated Evidence and Stage 2 are stable.
- **Stage 2 assessment:** The methods and expected results are proportional,
  but the timing is ambiguous enough to invite acceptance during this plan
  review. Retained evidence correctly leaves both labels pending, so the plan
  should make that same boundary explicit without renumbering or changing the
  claims.
- **Governing recommendation and disposition:** `accept`; blocking bounded
  correction. Preserve both full labels, observations, and expected results;
  change only their timing to the post-delivery Change Review acceptance-
  readiness gate and keep the current preview explicitly non-accepting.
- **Affected-surface set:** `proposal.md` Human Acceptance 1 and 2 timing;
  directly affected design acceptance wording, tasks, and evidence-status
  assertions only if needed for coherence. Existing evidence remains
  unresolved and no acceptance result changes.
- **Authority and route:** No planning or acceptance mutation authority is
  present. Route the exact correction through Change Update and return it as
  `bounded episode continuation` to this same Plan Review context and episode.

### Stage 2 result, proof preview, and required return

- **Disposition completeness:** Review Findings 11-15 are each `accept` with
  one governing recommendation, correction class, affected-surface set,
  authority result, lifecycle route, and expected correction identity. No
  supplied human review item was omitted, and no finding or agreement was
  treated as mutation authority.
- **Governing result:** `Ready after corrections`. The outcome and owner-
  selected lifecycle-review architecture are sound, but the plan is not
  stable or execution-eligible until the bounded strategic correction and
  plan corrections above are applied, reviewed, and checkpointed.
- **Required sequence:** Obtain exact authority for Roadmap Develop to correct
  and review the strategic support wording first. Then authorize Change Update
  to reconcile the stable roadmap checkpoint and Review Findings 11-13 and 15
  across the exact planning surfaces. Return the Change Update checkpoint as
  `bounded episode continuation` to this same Plan Review context and episode;
  do not start a nested or replacement reviewer. If the mutation workflow
  instead proves the result substantively recreated or unbounded, close this
  episode and requalify one new fresh Plan Review context.
- **Automated Evidence preview:** `Automated Evidence 1` must re-prove fresh
  lifecycle-review ownership, profile permissions, no nested reviewer, and
  same-episode returns. `Automated Evidence 2` must re-prove source
  preservation, review-only record writes, mutation non-certification, and
  the symmetric Stage 2 routes. `Automated Evidence 3` must exercise the local
  `status` plus `instructions apply` path, report store capability truthfully,
  preserve this delivery's separately invoked bootstrap limitation, and leave
  installation as the first genuine automatic execution-to-review proof.
  Prior delivered passes are invalidated for the corrected ownership claims.
- **Human Acceptance preview:** `Human Acceptance 1` will ask the owner to
  predict Plan Review mode, rigor, Explore, profile, authority, and later proof
  obligations. `Human Acceptance 2` will ask the owner to trace delivery
  sources, dispositions, correction routes, alignment, evidence, and the
  human-decision boundary. Both remain necessary because automation cannot
  prove owner comprehension, and neither opens until corrected delivery
  reaches Change Review acceptance readiness. This preview records no
  acceptance and invites later feedback or questions through the active
  review workflow.
- **Validation:** `openspec status --change unify-governed-review --json`
  reports every required artifact complete and Apply state `ready` with tasks
  45-49 pending. `openspec instructions apply --change
  unify-governed-review --json` resolves proposal, design, specs, and tasks
  and reports `44/49` complete. Target strict OpenSpec validation passed;
  all-item strict validation passed `13/13`; strict UTF-8 decoding passed for
  all 20 frozen packet files checked; focused relative Markdown targets
  passed; the profile JSON parsed and its enabled Codex mappings were
  complete; focused stale-language and route inspection produced the findings
  above; and pre-record `git diff --check` passed on a clean worktree.
- **Limitations:** Strict OpenSpec validates artifact structure but not the
  semantic contradictions above. Mermaid rendering was attempted but did not
  complete in the available review window; the four blocks have balanced
  fences and were compared structurally with their neighboring decisions and
  scenarios, while the prior delivery evidence records a successful render of
  the same four-diagram set before this plan correction. No store-capable CLI,
  live automatic handoff, corrected delivery, Human Acceptance, external
  harness, push, or publication was exercised.

## Consolidated Change Update return for Review Findings 11-15

- **Direction and batch boundary:** On 2026-08-04 the owner directed Plan
  Review to retain this episode, consolidate every authorized bounded plan
  correction into one Change Update batch, create one correction checkpoint,
  and review only the changed and directly affected return. No individual
  wording, terminology, formatting, or record-placement edit is a separate
  governed mutation return.
- **Prior review checkpoint:**
  `ca3cfbb892a735f4b58d9d40322c9e0b0e4b10c4` records Findings 11-15 and their
  dispositions together. The bounded roadmap wording correction is frozen at
  `b1f61d2` and remains inside this episode's affected context; no second fresh
  Plan Review episode is authorized or warranted.
- **Consolidated correction:** The plan now gives `independent-review` the
  lifecycle-review-owner role and review-record-and-checkpoint-only permission
  while leaving `fresh-reader` read-only; uses symmetric review-workflow source
  and same-episode return wording; repairs the duplicated normative keyword;
  requires status before Apply instructions; conditions store discovery and
  propagation on an applicable store and capable CLI, fails closed for an
  unsupported required store, and records local-root limitations truthfully;
  aligns the roadmap trace with the corrected support wording; and opens both
  retained Human Acceptance labels only after corrected delivery reaches
  stable Change Review acceptance readiness.
- **Changed planning surfaces:** `design.md`, `proposal.md`, `tasks.md`,
  `specs/change-execution/spec.md`, `specs/change-review/spec.md`,
  `specs/governed-review/spec.md`, `findings.md`, `evidence.md`, and this
  review record. No delivery, accepted specification, pending successor plan,
  archive, generated skill, or additional roadmap surface changed in this
  Change Update batch.
- **Correction identity:** `bounded episode continuation`. The correction
  preserves the core outcome, principal requirements, lifecycle-review-owner
  architecture, authority model, major risk, proof strategy, stable labels,
  and non-goals. The prior review's core judgment remains a reliable baseline.
- **Invalidated claims:** Adviser-only permissions, main-context bounded
  return, isolated-review source wording, unconditional store proof, and
  pre-delivery Human Acceptance timing are replaced by the accepted
  dispositions. No delivery evidence or acceptance result is promoted.
- **Validation:** Installed OpenSpec `1.1.1` successfully ran local-root
  `status` and `instructions apply`; `store` is unknown and status and
  instructions expose no `--store`, so the local result records that exact
  limitation and claims no store proof. Target strict validation passed; all-
  item strict validation passed `13/13`; focused stale-language, relative-link,
  strict UTF-8, and diff-hygiene checks passed; and all four Mermaid diagrams
  rendered successfully. One intermediate strict check exposed the corrected
  `SHALL` on a parser-sensitive line boundary; the same batch repaired it and
  the final strict checks pass.
- **Return:** Freeze all changed planning surfaces in one Change Update
  checkpoint and return that single checkpoint to this same Plan Review
  context and episode for bounded review of only changed and directly affected
  surfaces. Do not start a fresh episode unless the return proves the prior
  core judgment unreliable.

## Bounded review of consolidated correction `3b5ac7d`

- **Mode and episode:** One bounded same-context continuation of the fresh
  episode opened at `47d085e` and checkpointed at `ca3cfbb`. No new fresh
  episode or nested reviewer was started.
- **Correction identity:** Git confirms
  `3b5ac7d79d756f35309e3efff90bb15e6dd2d313` descends from review checkpoint
  `ca3cfbb892a735f4b58d9d40322c9e0b0e4b10c4` through support-brief correction
  `b1f61d218d99d74ea7438321c21cb90f854ebe6d`. The consolidated return changes
  the nine declared change-local plan and support files plus the one bounded
  roadmap support-brief surface. The changes preserve the core outcome,
  requirements, lifecycle-review-owner architecture, authority model, risk,
  proof strategy, stable labels, and non-goals, so `bounded episode
  continuation` is verified.

### Stage 1 resolution evidence

- **Review Finding 11 — resolved:** `design.md`, task 2.6, and the delivered
  profile now agree that `independent-review` is a lifecycle-review owner with
  `review-record-and-checkpoint-only` permission while `fresh-reader` remains
  read-only. Reviewed meaning and delivery remain outside review mutation
  authority.
- **Review Finding 12 — resolved:** The active deltas, design, and tasks use
  symmetric review-workflow source wording, return reliable remediation to the
  same review context and episode, preserve review-owned checkpoint writes,
  and contain one valid `SHALL` in the corrected execution requirement. No
  active plan surface retains the rejected main-context or isolated-adviser
  route.
- **Review Finding 13 — resolved with the recorded environment limitation:**
  The plan requires status before `instructions apply`, uses store discovery
  and `--store` only when a store applies and the installed CLI supports them,
  fails closed for an unsupported required store, and forbids a false store-
  proof claim. OpenSpec `1.1.1` successfully executes the local-root status and
  Apply-instructions path for this change but exposes no store command or
  `--store` capability, so store handling is truthfully `not applicable` to
  this reviewed local result rather than passed.
- **Review Finding 14 — correction content resolved; owning review evidence
  remains missing:** `b1f61d2` correctly changes the support brief's active
  per-action map to automatic Execute-to-Change Review handoff, makes Change
  Review itself the fresh isolated context, permits only review-owned record
  and checkpoint writes, and forbids a nested reviewer. The canonical roadmap
  outcome and maintained flow remain aligned. However, `b1f61d2` changes only
  the governed support brief, and the dedicated roadmap review record contains
  no Stage 1, Stage 2, or verdict entry for that Roadmap Develop support-
  surface mutation. Plan Review cannot certify a roadmap support mutation on
  behalf of Roadmap Develop.
- **Review Finding 15 — resolved:** Both stable Human Acceptance labels retain
  their claims, observations, and expected results and now open only after
  corrected delivery reaches stable Change Review acceptance readiness. The
  current Plan Review preview remains non-accepting, and retained evidence
  leaves both labels unresolved.

### Stage 2 dispositions and result

- **Findings 11, 12, 13, and 15:** `accept resolution`; no further plan
  correction, owner decision, or requalification is required. Their exact
  corrected surfaces and directly affected validation remain bounded and
  coherent.
- **Finding 14:** `accept partial resolution`; the strategic wording is
  correct, but its mandatory owning review proof is absent. This is an
  evidence/record correction, not a request to alter the approved strategy.
  Roadmap Develop review mode must review frozen support checkpoint `b1f61d2`,
  append its disposition and verdict to
  `roadmaps/openspec-governance-kit-v1-review.md`, and checkpoint only that
  review-owned result. The human-oriented brief must not become the review
  log. This Plan Review has no authority to perform or record that roadmap
  review.
- **Authority and return:** The latest Direction authorizes only this bounded
  Plan Review record and checkpoint. It supplies no roadmap-review-record
  mutation authority or cross-lifecycle certification. After Roadmap Develop
  supplies the missing review checkpoint, return only that evidence and the
  directly affected roadmap-trace claim to this same Plan Review context and
  episode. No new Change Update or fresh Plan Review is warranted unless that
  owning review changes protected strategy or invalidates the verified
  bounded identity.
- **Automated Evidence and Human Acceptance:** Automated Evidence 1 and 2 must
  still be rerun during corrected delivery; Automated Evidence 3 must exercise
  the local status-plus-Apply path and retain the bootstrap and store
  limitations. Human Acceptance 1 and 2 remain pending for post-delivery
  Change Review. No proof or acceptance result was promoted by this planning
  review.
- **Validation:** OpenSpec status reports the required plan complete and Apply
  state `ready` with tasks 45-49 pending; local status and Apply instructions
  execute successfully; target strict validation passes; all-item strict
  validation passes `13/13`; the profile roles and permissions match the
  correction; focused stale-route inspection passes except for historical
  records and unrelated main-context wording; and correction-range
  `git diff --check` passes. The consolidated Change Update record reports all
  four Mermaid diagrams rendered successfully.
- **Verdict:** `Ready after corrections`, not `Ready`. The plan meaning and
  consolidated planning correction are stable, but execution eligibility
  remains blocked solely on the missing Roadmap Develop review record and
  checkpoint for `b1f61d2`.

## Owner override and final stable result

- **Owner-response re-entry:** The owner responded `waive` and explicitly
  waived the missing dedicated Roadmap Develop review-record checkpoint for
  support-brief correction
  `b1f61d218d99d74ea7438321c21cb90f854ebe6d`. Governance qualification
  confirms the target, result, and exact skipped prerequisite are named. The
  override authorizes only this readiness disposition and review-record
  checkpoint; it grants no roadmap, planning, delivery, acceptance,
  completion, push, or publication mutation authority.
- **Waived prerequisite and risk:** The required Roadmap Develop Stage 1,
  Stage 2, verdict, and dedicated review-record checkpoint for the bounded
  support-surface mutation are `waived`, not passed. The retained limitation
  is that the corrected per-action wording has no independent operational
  review result from its lifecycle owner. The wording itself remains directly
  aligned with the canonical roadmap outcome and maintained flow evidence.
- **Finding status:** Review Findings 11, 12, 13, and 15 were resolved by
  consolidated Change Update checkpoint
  `3b5ac7d79d756f35309e3efff90bb15e6dd2d313`. Review Finding 14's strategic
  wording was corrected at `b1f61d2`; its only remaining prerequisite is now
  explicitly waived. No other finding, correction, owner decision, stale
  claim, or requalification remains.
- **Final verdict:** `Ready`. The plan is stable and execution-eligible under
  the existing authorized sequence, subject to ordinary Change Execute
  eligibility, authority, overlap, safety, and evidence gates. This Plan
  Review authorizes no execution by itself.

## Change Update episode: episode-atomic review correction

- **Input and authority:** The owner directed bounded roadmap, plan, and
  delivery corrections for episode-atomic review commits, objective fresh-
  review eligibility, one fresh context per target generation per top-level
  session, consolidated correction batches, and a finite convergence limit.
  The exact override waives intermediate mutation-handoff and review-record
  commits for this target and permits one provisional amend-only plan episode
  tip. It does not waive Plan Review, validation, scope or authority checks,
  Human Acceptance, Change Complete, or publication and unrelated-work
  prohibitions.
- **Episode base:** Roadmap episode commit
  `9c430f63505481cf93002abcda98644321d30856`. The worktree was clean at entry.
- **Correction identity:** `new plan generation`. The prior plan made fresh
  review renewal depend materially on edit breadth and allowed checkpoint-per-
  handoff behavior. This correction changes the governance and durability
  architecture, so one fresh Plan Review is objectively warranted. Under the
  override it is the only fresh Plan Review context permitted for this target
  generation in this top-level session.
- **Changed planning surfaces:** `proposal.md`, `design.md`, `tasks.md`, this
  `plan-review.md`, and the deltas for `governed-review`, `governed-work`,
  `roadmap-development`, `plan-review`, `change-initiation`, `change-update`,
  `change-execution`, and `change-review`.
- **Reconciled meaning:** A target generation is new only when a core outcome,
  principal requirement, architecture or authority model, major risk, or proof
  strategy invalidates prior judgment. Surface volume and cleanup are
  insufficient. One generation receives one fresh context per top-level
  session; renewed fresh need produces a frozen new-session packet. Stage 1
  completes before one consolidated correction batch, followed by a bounded
  same-context recheck and at most one newly introduced-defect follow-up.
  Initial mutation, records, corrections, and rechecks finalize as one durable
  episode commit, with amendment allowed only for a scope-clean unpublished
  dependency-free `HEAD` whose base remains reliable.
- **Preserved meaning:** Review remains mandatory and non-self-certifying;
  findings remain advisory; Governance retains lifecycle and authority
  routing; review workflows do not mutate roadmap, plan, or delivery meaning;
  Plan Review retains proportional rigor and acceptance preview; Change Review
  retains Verify composition, delivery evidence resolution, roadmap alignment,
  Human Acceptance, and the completion boundary.
- **Validation before fresh review:** Target strict validation passes; all-item
  strict validation passes `13/13`; strict UTF-8 and local Markdown-link checks
  pass; all four design Mermaid diagrams render; and `git diff --check` passes.
- **Handoff:** Create one unpublished provisional `update:` tip containing the
  complete correction and this record. The single fresh Plan Review workflow
  owns both stages, launches no nested reviewer, may write only this record and
  checkpoint the existing episode tip, and returns either a stable verdict or
  one consolidated correction packet for same-context bounded recheck. Renewed
  fresh need stops for a new top-level session.

## Fresh Plan Review of episode-atomic generation `80d8cad`

- **Trigger and authority:** Automatic fresh Plan Review handoff from the
  Change Update generation at
  `80d8cadeb526eaa70ceb63cb04e4b603f3d9fc9a`. The owner-authorized episode
  override permits this workflow to append only this record and amend it into
  the existing unpublished tip. It waives the separate reviewer launch and
  intermediate review-record commit, but not review, validation, scope,
  authority, Human Acceptance, completion, publication, or unrelated-work
  boundaries.
- **Mode and episode:** Fresh independent review. This context is the isolated
  lifecycle-review owner, owns both stages and this record, and launched no
  nested reviewer. The frozen generation has tree
  `fa1efe8ea91fd3970441161b2893ad774f051277` and direct episode base
  `9c430f63505481cf93002abcda98644321d30856`.
- **Rigor:** `Adversarial premise review`. The generation changes
  cross-lifecycle review ownership, authority-preserving correction routes,
  convergence, and Git-history semantics. Failure is difficult to unwind,
  nested correction routes create consequential interactions, and several
  credible episode-boundary designs exist. File count and plan length did not
  determine this tier. No Explore probe was used because the repository's
  exact Git topology and normative routes exposed the material alternatives
  directly.
- **Configuration:** Semantic profile `independent-review`; Codex harness;
  requested model `gpt-5.6-sol`; requested reasoning `high`. The host did not
  expose actual model or reasoning values, so no actual-selector claim is
  made. The exact owner override supplied the fresh isolated workflow
  directly; no fallback or additional reviewer was used.
- **Packet identity and safety:** `HEAD` matched the named provisional tip,
  its direct parent matched the roadmap episode base, and the worktree and
  index were clean. The commit changes only twelve declared change-local
  planning paths, is the leaf of all locally known history, and is contained
  only by local `main`. `origin/main` and the other advertised remote branch
  remain behind and do not contain the tip. The pre-review SHA-256 of this
  record was
  `644fee0d7c538744f8f4ccca7f2ba25f06a1ff99543249172b6e25f8584af739`.
- **Packet and sources:** Every proposal, design, task, delta, and prior review
  episode under this change; retained findings and evidence; V1 roadmap item
  7, its support brief, maintained flow, and dedicated review record;
  relevant accepted specifications; Governance and applicable standards;
  current operational skills and profile configuration; pending-change
  overlap; OpenSpec status and validation; and Git history and the complete
  `9c430f6..80d8cad` diff.

### Stage 1 findings

#### Review Finding 16: Episode-atomic commits are not closed under nested lifecycle correction or stop re-entry

- **Source and reviewed target:** Review-workflow finding against generation
  `80d8cad`; high confidence from direct comparison of the one-commit episode
  requirement, Change Review's roadmap-and-plan correction routes, Git's
  linear parent relation, and the stop/re-entry contract.
- **Claim and concern:** The plan requires each roadmap, plan, or delivery
  review episode to own one amend-only `HEAD` commit, including its mutation,
  review record, correction batches, and rechecks. It also requires an active
  delivery review to route a plan correction through Change Update and Plan
  Review, or a strategic correction through Roadmap Develop before Change
  Update, and then resume Change Execute. It does not define a realizable Git
  topology or episode transition for those nested routes. A child plan or
  roadmap commit makes the delivery tip non-`HEAD` and dependent, so it can no
  longer be amended. Amending the delivery tip instead would collapse two or
  three lifecycle episodes, owners, record sets, and checkpoint prefixes into
  one commit. The same gap appears when an episode finalizes at an owner or
  authority stop and the later qualified response resumes correction.
- **Evidence and affected surface:** Proposal one-commit and safely-stopped
  promises; design decisions 7, 10, and 11; the Change Review roadmap/plan
  correction loop; `governed-review` one-commit, convergence, and stop
  requirements; plan, update, execution, and delivery-review episode
  requirements; operations behavior planned by tasks 8.1 and 8.3; rollback,
  proof, acceptance, and tasks 8.6-8.7. Current operations only supports a
  new explicit-path commit at each handoff and therefore supplies no hidden
  resolution.
- **Confidence and limitation:** High for the contradiction. This review did
  not implement competing branch or worktree designs because both are outside
  review authority and generalized orchestration is a non-goal.
- **Suggested remedy:** Define one lifecycle episode as owning one commit and
  close it before a correction crosses to another lifecycle mutation owner.
  The roadmap or plan correction then receives its own episode commit; later
  delivery resumes in a successor delivery episode linked to the stopped
  result. State whether the same review context may perform a bounded review
  of that successor and which claims remain valid. Define how an exact owner
  response continues from a safely stopped commit without reopening or
  rewriting a finalized episode. Also define the durable identities: episode
  base, exact provisional Git tree for each return, final commit reported
  after creation, retained commit message/prefix, and linked predecessor and
  successor episodes.
- **Input classification:** Review finding, advisory; it supplies no mutation
  authority.

#### Review Finding 17: New-generation eligibility and the one-fresh budget give conflicting routes

- **Source and reviewed target:** Review-workflow finding against generation
  `80d8cad`; high confidence from direct comparison of the shared, Plan
  Review, Change Review, Update, Execute, and Roadmap Develop deltas.
- **Claim and concern:** The plan says every objectively new plan or delivery
  generation receives fresh review and separately limits each generation to
  one fresh context per top-level session. Its correction scenarios instead
  send a newly created generation to a new top-level session because the prior
  generation already consumed fresh review. A successor generation has not
  consumed its own per-generation allowance, so both `fresh now` and `freeze
  for a new session` satisfy different controlling statements. The packet
  also does not define whether plan and delivery generations use separate
  budget keys, which could accidentally make a fresh Plan Review suppress the
  required first-delivery Change Review.
- **Evidence and affected surface:** Proposal mode and renewal promises;
  design decision 3 and both mode diagrams; `governed-review` mode scenarios;
  the Plan Review, Change Review, Change Update, Change Execute, and Roadmap
  Develop generation clauses; tasks 8.2-8.3 and 8.6; Automated Evidence 1 and
  3; Human Acceptance 1; and new-session packet and convergence records.
- **Confidence and limitation:** High for the conflicting route. The roadmap
  target consistently values a new-session stop for genuine renewed-fresh
  need, so no new strategic choice appears necessary if the plan makes that
  selected consequence explicit.
- **Suggested remedy:** Define the generation identity and fresh-budget key
  explicitly, including lifecycle owner, target, generation, and top-level
  session. State that the first roadmap, first plan, and first delivery are
  distinct review targets. If a correction invalidates reviewed generation
  `G`, close `G`, create a successor-generation packet, and require that
  successor's fresh review to start in a new top-level session; do not imply
  that `G+1` already consumed its own context. Reconcile every scenario and
  diagram to that one route.
- **Input classification:** Review finding, advisory; it supplies no mutation
  authority.

#### Review Finding 18: The plan defines two incompatible permission identifiers

- **Source and reviewed target:** Review-workflow finding against generation
  `80d8cad`; high confidence from the design example and the delivered profile
  configuration that task 8 will update.
- **Claim and concern:** The design's canonical JSON example changes the
  independent-review permission to
  `review-record-and-episode-checkpoint-only`, while the actual declarative
  configuration and prior accepted plan use
  `review-record-and-checkpoint-only`. No migration, schema change, or
  consumer update selects one identifier. A literal validator or consumer can
  therefore accept the design and reject the file, or preserve the file and
  violate the example.
- **Evidence and affected surface:** Design decision 13 and JSON example;
  profile contract and actual configuration; task 8.3 profile reconciliation;
  task 8.6 profile validation; owner guidance and every review owner that
  records the effective permission.
- **Confidence and limitation:** High. The semantic boundary is otherwise
  consistent: review records and episode checkpointing are allowed, reviewed
  meaning and delivery mutation are not.
- **Suggested remedy:** Preserve the existing
  `review-record-and-checkpoint-only` identifier unless the plan intentionally
  specifies and tests a schema migration. Align the design example, task, and
  validators to the selected literal and remove the nearby duplicated
  `records and record` wording while editing that passage.
- **Input classification:** Review finding, advisory; it supplies no mutation
  authority.

### Stage 2 dispositions and consolidated correction packet

- **Review Finding 16 assessment and disposition:** The concern is verified.
  It affects architecture, ownership, Git operations, failure and recovery,
  rollback, validation, evidence, acceptance timing, and convergence, but not
  roadmap item 7's outcome. `accept`; blocking `material plan change` within
  the authorized item. Governing recommendation: use explicit episode closure
  and successor episodes at cross-lifecycle or qualified-stop boundaries,
  preserve one owner and one commit per episode, and make identity and amend
  safety executable. Route through Change Update and return the exact bounded
  impact to this review episode.
- **Review Finding 17 assessment and disposition:** The concern is verified.
  It affects mode selection, isolation, recursion prevention, review packets,
  proof, and owner predictability. `accept`; blocking `bounded correction` of
  the already selected new-session-renewal decision. Governing recommendation:
  define generation and budget scope once, distinguish roadmap/plan/delivery
  targets, and reconcile all routes to successor review in a new top-level
  session. Route in the same Change Update batch.
- **Review Finding 18 assessment and disposition:** The concern is verified.
  It affects the machine-readable profile contract, validators, review-owner
  permissions, and documentation accuracy. `accept`; blocking `bounded
  correction`. Governing recommendation: retain the existing literal, align
  its example and consumers, and test exact-string consistency in the same
  batch.
- **Authority result:** This review may change only this record. The owner-
  directed episode correction already establishes the target and planning
  result, and the three findings reconcile that result without changing the
  roadmap outcome, sequence, authority boundary, accepted non-goals, or
  acceptance claims. The parent Change Update workflow must verify its exact
  mutation authority, then may apply one consolidated batch. No additional
  owner design decision is required by the current evidence.
- **Exact changed and affected surfaces:** `proposal.md`; `design.md` decisions
  3, 7, 10, 11, and 13, diagrams, risks, migration, rollback, and open
  questions; `tasks.md` 8.1-8.3 and 8.6-8.7; deltas for `governed-review`,
  `roadmap-development`, `plan-review`, `change-initiation`, `change-update`,
  `change-execution`, and `change-review`; this record; the planned shared
  review and operations contracts; Roadmap Develop, Initiate, Plan Review,
  Update, Execute, and Change Review skills; profile validation and owner
  guidance; Automated Evidence 1-3; and Human Acceptance 1. Accepted specs,
  roadmap strategy, maintained roadmap flow, current implementation,
  successor plans, and Human Acceptance results remain outside the correction
  write set.
- **Required correction content:** (1) settle the linear Git topology for a
  delivery finding that routes through roadmap and/or plan correction; (2)
  settle stop-finalization and later owner-response continuation; (3) specify
  exact tree, base, final-commit, message-prefix, predecessor/successor, and
  fail-closed publication/dependency safety evidence; (4) define generation
  and fresh-budget scope and one new-session route; and (5) use one profile
  permission identifier. Preserve the one-commit-per-episode objective without
  using branches, worktrees, a controller, or shared mutation authority as an
  unstated solution.
- **Correction identity and return:** Expected `bounded episode
  continuation`. The core outcome, lifecycle-review-owner architecture,
  review/mutation authority separation, two-stage method, proportional rigor,
  major risk, proof labels, acceptance labels, roadmap dependencies, and
  non-goals remain reliable. Return exact changed surfaces, directly affected
  context, provisional tree, invalidated and preserved claims, validation,
  and limitations to this same review context for one bounded recheck. If the
  correction instead introduces shared multi-owner commits, branch/worktree
  orchestration, or changes the roadmap's new-session decision, identify it
  as unbounded and stop for requalification.
- **Invalidated claims:** The current plan has not yet proved that every
  cross-lifecycle correction can preserve one commit per episode, that a
  safely stopped episode can resume coherently, that new-generation routing is
  deterministic, or that the profile example matches the delivered schema.
  The reported strict, link, UTF-8, Mermaid, and diff checks remain valid only
  for structure and syntax and do not establish those semantic claims.
- **Preserved claims:** Mandatory review, one fresh lifecycle-review owner with
  no nested reviewer, review-record-only meaning changes, advisory findings,
  separately qualified mutation authority, symmetric stages, complete impact
  assessment, Plan Review rigor and acceptance preview, Change Review Verify
  composition and roadmap alignment, stable evidence and acceptance labels,
  bootstrap limitations, and the no-push/no-publication/no-controller
  boundaries remain supported.
- **Tests required after correction:** Exercise clean normal episode
  finalization; one bounded same-lifecycle correction; an owner/authority stop
  and later qualified response; unsafe published, non-`HEAD`, dependent,
  unrelated-path, and unreliable-base cases; delivery review routing only a
  plan correction; delivery review routing roadmap then plan correction;
  resumed delivery and linked successor evidence; first roadmap, first plan,
  first delivery, bounded correction, successor generation, and new-session
  renewal decision cases; separate plan/delivery budget keys; exact profile
  literal validation; target and all-item strict OpenSpec validation; focused
  route, link, UTF-8, Mermaid, scope, history, and `git diff --check` checks.
- **Automated Evidence preview:** Automated Evidence 1 must prove the corrected
  generation table, atomic episode boundaries, safety failures, and one
  durable commit for each actual episode. Automated Evidence 2 must prove the
  roadmap-plus-plan delivery correction topology and preserved authority and
  claims across successor episodes. Automated Evidence 3 must use this plan
  review and the later execution/Change Review path without claiming automatic
  bootstrap transport or store support that did not run.
- **Human Acceptance preview:** Human Acceptance 1 still asks the owner to
  predict Plan Review mode, rigor, profile, authority, proof, and the corrected
  episode/new-session boundary. Human Acceptance 2 still asks the owner to
  trace delivery findings through roadmap, plan, delivery, evidence, and the
  human-decision boundary. Both remain necessary because automated assertions
  cannot prove owner comprehension, and neither opens before corrected
  delivery reaches stable Change Review acceptance readiness. This preview is
  not acceptance; questions or feedback remain welcome through the active
  review workflow.
- **Independent validation:** OpenSpec status reports every Apply-required
  artifact complete. Target strict validation passed; all-item strict
  validation passed `13/13`; strict UTF-8 decoding passed for all 16
  change-local Markdown/YAML files checked; focused local Markdown targets
  passed; all four design Mermaid diagrams rendered successfully; and
  `git diff --check 9c430f6..HEAD` passed. The enabled Codex profile mapping is
  structurally complete. No live handoff, store, external harness, delivery,
  Human Acceptance, completion, push, or publication was exercised.
- **Verdict:** `Ready after corrections`, not `Ready`. Review Findings 16-18
  form one blocking correction packet. Stage 1 is complete, and no other
  supplied or discovered item remains undispositioned.

## Consolidated Change Update return for Review Findings 16-18

- **Authority and episode:** The owner-authorized Change Update applied the
  complete fresh-review packet as one bounded batch. Episode base remains
  `9c430f63505481cf93002abcda98644321d30856`; the provisional `update:` tip is
  the amended descendant of reviewed commit `57ff181`. No new reviewer,
  independent episode, owner choice, roadmap mutation, implementation, or
  unrelated path was introduced.
- **Review Finding 16 — resolved:** The plan now makes one mutation owner the
  episode boundary. Same-owner initial mutation, review record, consolidated
  remediation, bounded recheck, and permitted follow-up may amend one safe
  provisional tip. A cross-lifecycle mutation or qualified stop finalizes the
  predecessor; Roadmap Develop, Change Update, and resumed Change Execute each
  own linked successor commits in dependency order. The same review context may
  bounded-review a reliable successor, but no finalized predecessor is
  reopened. Stop/re-entry follows the same successor rule.
- **Review Finding 17 — resolved:** The recorded fresh-budget key is `(top-
  level session, lifecycle owner, target, generation)`, so roadmap, plan, and
  delivery are distinct review targets. A successor generation created by a
  correction during active fresh review is explicitly renewed-fresh work and
  waits for a new top-level session even though its own generation allowance
  is unused. This separates objective freshness from permission to launch it
  inside the current session.
- **Review Finding 18 — resolved:** The plan preserves the existing exact
  `review-record-and-checkpoint-only` identifier and defines its meaning as
  review-record writes plus safe episode checkpointing, never reviewed-result
  mutation. The design example, tasks, shared delta, configuration expectation,
  validators, and consumers now agree; duplicated nearby wording was removed.
- **Git identity and safety contract:** Each episode records owner, target,
  generation, session label, base, provisional/final tree, lifecycle prefix and
  message, and predecessor/successor links. Immediately before amendment the
  workflow must verify expected `HEAD`/tree/parent, no known publishing ref or
  dependent commit, exact staged/unstaged/untracked/deleted scope, base
  ancestry, dependency reliability, focused validation, and `git diff
  --check`. Missing evidence fails closed. Returns use immutable base plus
  current tree; the final SHA is reported only after the last amendment to
  avoid a self-referential commit identity.
- **Changed surfaces:** `proposal.md`; `design.md`; `tasks.md`; deltas for
  `governed-review`, `governed-work`, `roadmap-development`, `plan-review`,
  `change-initiation`, `change-update`, `change-execution`, and
  `change-review`; and this record.
- **Invalidated and preserved claims:** The correction invalidates only the
  earlier same-tip cross-owner topology, ambiguous successor-generation budget,
  and alternate permission literal. It preserves the roadmap outcome,
  lifecycle-review-owner architecture, authority separation, two-stage method,
  proportional rigor, evidence and acceptance labels, non-goals, and the
  bootstrap restrictions.
- **Validation:** Target and all-item strict OpenSpec validation pass (`13/13`);
  strict UTF-8 and focused local-link checks pass; all four design Mermaid
  diagrams render; and `git diff --check` passes. Cross-lifecycle, stop/re-entry,
  unsafe-amend, generation-budget, and exact-profile cases remain required
  delivery evidence under tasks 8.1-8.7 rather than being falsely claimed as
  implemented here.
- **Return identity:** `bounded episode continuation`. Return these exact
  surfaces and limitations to the same isolated Plan Review context for its
  bounded recheck. No renewed fresh review is warranted.

## Bounded recheck of consolidated correction for Review Findings 16-18

- **Review identity and boundary:** This is the same-context bounded recheck of
  reviewed tip `57ff1810074a5012bd4539f3a1f4e0d9ab5ecb7c`, not a fresh review
  or a new reviewer episode. The returned provisional tip is
  `44406c86236cd1d564511379066f84d8dfcae66a`, with immutable base/parent
  `9c430f63505481cf93002abcda98644321d30856` and returned tree
  `1012888e78f61f1a22ae2b41d27dfde25a4dc37a`. Stage 1 remains closed. This
  recheck examines Findings 16-18, their changed surfaces, and only directly
  affected lifecycle consistency.
- **Review Finding 16 — accepted as resolved:** The corrected requirements
  make the lifecycle mutation owner the atomic episode boundary. A handoff to
  Roadmap Develop or Change Update, or a qualified stop, finalizes the current
  episode; later roadmap, plan, owner-response, and resumed `execute:` work
  opens linked successor episodes without amending a predecessor. Same-context
  bounded review is permitted only for a reliable linked successor. Required
  episode identity, base/tree, prefix/message, links, publication/dependency,
  path-scope, ancestry, validation, and fail-closed amend checks now make that
  topology executable rather than aspirational.
- **Review Finding 17 — accepted as resolved:** Fresh-review accounting now
  records `(top-level session, lifecycle owner, target, generation)` and treats
  roadmap, plan, and delivery as distinct targets. A successor generation
  created during active fresh review closes the predecessor and waits in a
  frozen packet for a new top-level session even though the successor has not
  consumed its own fresh allowance. The eligibility rule and launch budget no
  longer conflict.
- **Review Finding 18 — accepted as resolved:** Configuration, validation, and
  consumers consistently use the exact
  `review-record-and-checkpoint-only` permission literal. Its meaning remains
  limited to review-record writes and safe episode checkpointing and grants no
  reviewed-result mutation authority.
- **Directly affected consistency:** Proposal, design, tasks, and the eight
  changed delta specifications consistently preserve separate mutation owners,
  linked predecessor/successor commits, stop/re-entry behavior, the renewed-
  fresh new-session boundary, and the unchanged authority separation. No
  newly introduced or newly exposed blocking defect was found. The single
  permitted follow-up packet is not used, and renewed fresh review is not
  warranted.
- **Stage 2 disposition and authority:** All three blocking findings are
  resolved by the authorized consolidated Change Update batch. No remaining
  correction, owner decision, authority expansion, roadmap mutation,
  implementation, acceptance action, or external effect is requested. The
  plan remains bounded to the approved roadmap outcome and is Apply-ready.
- **Invalidated and preserved claims:** The correction restores the previously
  invalidated cross-lifecycle atomicity, safe stop/re-entry, deterministic
  successor-generation routing, and exact-profile-schema claims. Mandatory
  review, lifecycle-review ownership, no nested reviewer, review/mutation
  authority separation, two stages, proportional rigor, complete impact
  assessment, evidence and acceptance labels, bootstrap limits, and non-goals
  remain preserved.
- **Validation:** Target strict validation passes; all-item strict validation
  passes `13/13`; strict UTF-8 and focused local-link checks pass; all four
  design Mermaid diagrams render; and `git diff --check` passes. These checks
  establish plan structure and syntax only. Delivery, live handoff, store and
  external-harness behavior, publication, Human Acceptance, and completion
  remain unexercised and are correctly retained as implementation/review
  evidence obligations.
- **Acceptance preview:** Automated Evidence 1-3 and Human Acceptance 1-2
  remain coherent and unchanged in purpose. This bounded recheck does not
  perform or infer Human Acceptance.
- **Verdict:** `Ready`. Findings 16-18 are closed, every supplied item is
  dispositioned, Stage 2 is stable, and no blocker remains in the reviewed
  plan generation.

## Owner clarification: bounded review belongs to the main-agent context

- **Source and classification:** The owner directed an immediate bounded plan
  correction after observing that the isolated fresh Plan Review was resumed
  for correction rechecks. This is qualified Direction for the exact planning
  clarification; execution remains aborted and outside this update.
- **Observed failure:** This top-level session created only one distinct fresh
  reviewer context, but resumed it through follow-up turns and used it for the
  bounded correction recheck. That did not create another fresh context, yet
  it violated the intended ownership boundary and recreated review-loop
  overhead. Historical entries above remain factual records of what occurred,
  not normative examples of the corrected workflow.
- **Governing correction:** A fresh isolated reviewer invocation is terminal
  after it completes Stage 1 and Stage 2, writes its record, and returns one
  consolidated packet. It cannot be resumed, followed up with, or replaced for
  bounded work. The presiding main-agent context applies authorized correction
  batches and performs every bounded recheck and permitted newly introduced-
  defect follow-up itself, without dispatching a reviewer. In this contract,
  `same context` means the presiding main-agent context.
- **Changed surfaces:** `proposal.md`, `design.md`, `tasks.md`, this record, and
  the deltas for `governed-review`, `roadmap-development`, `plan-review`,
  `change-initiation`, `change-update`, `change-execution`, and
  `change-review`.
- **Impact and identity:** `bounded episode continuation`. The correction does
  not change the outcome, generation criteria, review requirement, authority
  model, rigor, stages, episode commits, convergence budget, evidence labels,
  acceptance labels, or implementation scope. It changes only who performs a
  bounded recheck and makes the fresh invocation terminal.
- **Main-context bounded disposition:** The presiding main agent inspected the
  corrected statements and their direct consumers. They now consistently
  prohibit isolated-reviewer follow-up, assign bounded rechecks to the main
  agent, and retain the new-session stop when genuinely fresh judgment becomes
  necessary. No fresh reviewer was dispatched for this correction.
- **Status:** `Ready` after the validation recorded for this update. Execution
  remains paused for a separately invoked fresh top-level session.

## Change Update return for owner-approved feedback simplification

- **Source and authority:** The owner approved the governing dispositions for
  Feedback Items 28-49 on 2026-08-05. Items 29-31, 34, and 45 first produced
  stable reviewed roadmap checkpoint `614144e`; the remaining correction and
  exact item-local roadmap ownership rule are authorized planning work for
  `unify-governed-review`. Human Acceptance 1-2 remain unobserved.
- **Run identity:** Immutable Change Update base and roadmap predecessor
  `614144e`; initial working commit
  `716c63ef242416216bb1a95d0e55f8a811447dbc` with message `update: simplify
  governed review plan`. The update changes the proposal, design, tasks, and
  all nine existing delta specifications. This entry is the only additional
  lifecycle-record path.
- **Implemented feedback labels:** Feedback Items 28-49. The plan now preserves
  the measured overhead evidence; makes only the roadmap canonical at its
  layer; keeps roadmap items functional; defines support-only, item-local, and
  strategic alignment; routes eligible human input directly to Stage 2;
  introduces Preflight, Stage 1, and Stage 2 before use; establishes target-
  specific review baselines and the higher effectively-new threshold; validates
  contained packets; separates action authority from same-session
  continuation; treats the presiding context as the default; limits repeated
  proof to changed evidence or assumptions; removes the user-facing budget key;
  defines Stage 1 and the no-item fast path; defines response classes and
  consequences; gives Stage 2 authority/routing ownership; scopes evidence and
  acceptance by target; makes the review standard a shared library; restores
  exact standards and upstream workflow names; clarifies same-owner and cross-
  owner correction; and keeps fresh readers outside lifecycle review.
- **Invalidated claims:** The prior plan's `review version` discriminator,
  consequential-local-change renewal bar, broad history packets, human input
  as Stage 1 material, repeated deterministic proof, user-facing budget key,
  canonical support brief and maintained flowchart, mandatory separate roadmap
  alignment run, `shared-context` default terminology, opaque upstream or
  successor wording, and implied same-session execution continuation are
  superseded.
- **Preserved claims:** Every completed governed mutation still enters review
  before stability; every first target receives isolated read-only Stage 1;
  later review remains mandatory and proportional; Stage 1 stays terminal and
  advisory; Stage 2 and Governance retain decisions and authority; mutation
  workflows never self-certify; one governed run uses one durable checkpoint;
  stable Automated Evidence 1-3 and Human Acceptance 1-2 labels, profile
  semantics, accepted dependency, roadmap outcome/sequence/status, non-goals,
  security, permission, failure/recovery, external-effect, and acceptance
  boundaries remain unchanged.
- **Validation:** `openspec validate unify-governed-review --strict`, strict
  UTF-8 decoding, exact upstream-name scans, and `git diff --check` pass. All
  three changed Mermaid diagrams render with Mermaid CLI. The schema reports
  the plan complete and Apply-ready.
- **Return identity and limitations:** `effectively new target — isolated Stage
  1 required`. The correction is cross-cutting and extensively interacts with
  review entry, baseline, procedure, authority, evidence, roadmap ownership,
  skills, and proof, so prior isolated plan-review coverage is not reusable.
  The packet excludes conversations, superseded support snapshots, unrelated
  deltas, pending-change mutation, and duplicated validation logs; the durable
  Feedback Items 28-49 and exact plan diff provide the evidence index. No
  implementation, acceptance, completion, archive, push, publication, or
  external effect has occurred.
- **Required return:** Plan Review must run one isolated read-only Stage 1 over
  the contained packet, complete Stage 2 in the presiding context, preview
  Automated Evidence 1-3 and Human Acceptance 1-2, and return control after a
  stable result. Execution must begin only in a fresh owner session under
  separately qualified authority.
