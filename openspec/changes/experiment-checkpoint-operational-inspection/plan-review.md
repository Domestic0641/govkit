# Plan Review: experiment-checkpoint-operational-inspection

## Preflight

- **Entry provenance:** Automatic handoff from Change Initiate.
- **Target:** Complete standalone plan at initiation checkpoint `0a72f99`.
- **Review baseline:** None; this is a new capability and first plan review.
- **Coverage:** `new`. No prior independently reviewed plan exists.
- **Rigor:** `Adversarial`. The plan selects among credible direct-Git and
  wrapper alternatives, makes consequential read-only and evidence claims, and
  must remain reversible without creating false governance confidence.
- **Stage 1 mode:** One isolated read-only reviewer under the OpenSpec Explore
  stance, as required for automatic new Adversarial Plan Review.
- **Profile:** `stage-1-reviewer`; Codex producer `gpt-5.6-sol` medium recovered
  from the current rollout record; selected/requested reviewer
  `gpt-5.6-sol` high. The host did not expose the actual reviewer
  configuration, so it remains unknown.
- **Packet:** Proposal, delta, design, tasks, adopted CLI evidence packet,
  checkpoint Operations and research standards, current CLI architecture,
  source checkpoint diff, structured diagnostics, and official Git status and
  global-option documentation. Authoring conversation and unrelated history
  were excluded.
- **OpenSpec:** Exact version 1.8.0; status reports planning complete and 16
  implementation tasks pending; strict validation passes.
- **Archive applicability:** Four `ADDED` requirements under new capability
  `checkpoint-operational-inspection`, no accepted counterpart, and no
  `skip_specs` conflict. A positive retained result would create one accepted
  capability. A negative/remove result cannot archive this delta unchanged.
- **Roadmap:** No active roadmap applies. The owner explicitly confirmed the
  informed standalone route; no roadmap lifecycle effect is claimed.
- **Overlap:** The reviewed checkpoint and worktree are clean. Review depends
  only on the frozen plan, adopted packet, named standards/source, and current
  structured OpenSpec results.

## Review Finding 1: The fact bundle lacks field-level sufficiency evidence

- **Stage 1 concern:** The six-change summary proves recurring broad fact
  assembly but does not trace parent/tree, author identity, candidate paths, or
  remotes to repeated uses or consequences. A narrower direct recipe remains a
  credible simpler complete alternative.
- **Stage 2 assessment:** Accepted. Operations directly supports repository
  root, branch/detached state, `HEAD`, worktree/index path state, and local
  identity availability for an initial checkpoint scenario. It does not
  support remotes for that scenario, and the packet does not establish present
  need for parent/tree or arbitrary candidate-path inspection.
- **Disposition:** `plan correction`, pending owner confirmation.
- **Governing response:** Narrow the experiment to the exact initial-checkpoint
  facts above, add a field-to-source/use/consequence matrix, and record direct
  Git/no-change alternatives. Remove unsupported fields rather than deferring
  field selection into implementation.
- **Affected surfaces:** Proposal outcome, requirements, command interface,
  design, fixtures, tasks, evidence baseline, acceptance preview.

## Review Finding 2: The benefit comparison favors the wrapper by construction

- **Stage 1 concern:** One wrapper invocation will always look smaller than its
  underlying Git commands; one uncontrolled comprehension sample cannot
  establish fewer omissions, and maintenance has no threshold.
- **Stage 2 assessment:** Accepted. Safety and exactness remain falsifiable, but
  the primary benefit claim needs outcome-level controls and must count hidden
  internal work.
- **Disposition:** `plan correction`, pending owner confirmation.
- **Governing response:** Freeze an exact manual recipe and the inspector packet
  for the same narrowed facts; run at least three paired cold-context trials
  under one recorded evaluation configuration; predeclare fact recall,
  retained-judgment recall, omissions/corrections, reliable time or command
  measures, internal Git calls, and implementation/test/documentation size.
  Retention requires no safety regression and a useful result after maintenance
  cost, not merely fewer top-level tokens.
- **Affected surfaces:** Hypothesis, Automated Evidence 2, fixture/evaluation
  design, tasks, Human Acceptance 1, retention gate.

## Review Finding 3: Consistency and network claims exceed the design

- **Stage 1 concern:** Optional-lock and lazy-fetch controls are not a general
  immutability or network sandbox, and sequential commands can observe drift or
  ABA changes.
- **Stage 2 assessment:** Accepted. The current wording overclaims. The POC can
  safely promise an allowlisted contained local command set, prevention of lazy
  object fetch and optional writes, repeat-snapshot drift detection, and an
  explicitly momentary observation—not universal network denial or durable
  consistency.
- **Disposition:** `plan correction`, pending owner confirmation.
- **Governing response:** Specify the contained environment and command
  allowlist; prohibit remote commands and helpers; intercept invocations in
  tests; derive dynamic facts from NUL-delimited porcelain snapshots; require
  matching repeated snapshots or return `conflicting`; record residual
  concurrent/ABA and post-return drift limitations.
- **Affected surfaces:** Read-only requirement, consistency semantics, risks,
  safety tests, result limitations, evidence claim.

## Review Finding 4: Candidate and pathname semantics are incomplete

- **Stage 1 concern:** Ignored/absent/directory/rename/symlink/pathspec and
  non-UTF-8 cases make arbitrary candidate-path relationships much larger than
  planned; pre-escaping machine JSON can lose identity.
- **Stage 2 assessment:** Accepted. Candidate paths are not necessary for the
  smallest operational-inspection experiment and create disproportionate
  filesystem and encoding scope.
- **Disposition:** `plan correction`, pending owner confirmation.
- **Governing response:** Remove `--path` and candidate relationships. Parse Git
  output as bytes with strict UTF-8 decoding; fail visibly on unsupported path
  bytes; preserve JSON's own lossless escaping instead of pre-escaping machine
  values; test control characters, spaces, rename endpoints, symlinks, ignored
  entries when emitted, and invalid bytes.
- **Affected surfaces:** Interface, requirements, design, fixtures, privacy and
  terminal-safety claims, tasks.

## Review Finding 5: Success, failure, and parser behavior are ambiguous

- **Stage 1 concern:** Unknown headers and data records, unborn repositories,
  unmerged/submodule/copy states, exit status, stream ownership, diagnostic
  privacy, and supported Git versions are not specified coherently.
- **Stage 2 assessment:** Accepted. A versioned JSON capability needs one exact
  envelope and parser policy before implementation.
- **Disposition:** `plan correction`, pending owner confirmation.
- **Governing response:** Define versioned success and failure envelopes, stable
  exit codes and stdout/stderr rules, sanitized diagnostics, no partial-success
  claims, supported Git-version policy, ignored unknown `#` headers, explicit
  handling for ordinary/rename/unmerged/untracked/ignored and submodule states,
  and fail-closed unknown data records. Include unborn and configuration-
  independent rename/copy behavior in fixtures.
- **Affected surfaces:** Requirements, interface contract, design, failure
  handling, compatibility, tests, evidence.

## Review Finding 6: Negative results have no exact lifecycle exit

- **Stage 1 concern:** The tasks can create and integrate the prototype before
  its retention decision, while a failed gate stops without saying whether to
  remove code, preserve evidence, revise the plan, or withdraw the delta.
- **Stage 2 assessment:** Accepted. Negative evidence is valuable, but it cannot
  leave an unaccepted capability or archive a contradictory delta.
- **Disposition:** `plan correction`, pending owner confirmation.
- **Governing response:** Add a conditional exit map: safety failure stops with
  exact retained state and recovery evidence; value/comprehension failure
  returns an owner choice between bounded revision and removal; removal deletes
  script, tests, inventory, and guidance, preserves sanitized negative evidence,
  and routes Change Update to withdraw/reframe the delta before review;
  protected-meaning revision routes Change Update and renewed Plan Review;
  only positive gates proceed through Change Review, explicit Human Acceptance,
  and later completion.
- **Affected surfaces:** Task ordering, evidence ownership, cleanup, acceptance,
  delta/archive meaning, lifecycle route, safe delivery.

## Consolidated Stage 2 result

All six findings are genuine and blocking. They combine into one coherent plan
correction rather than six independent outcomes. The correction preserves the
owner's underlying objective—a bounded, project-local, read-only CLI proof of
concept that tests value without authority inference—but materially narrows the
fact set and strengthens the experimental, parser, consistency, failure, and
negative-result contracts.

The correction changes protected plan meaning and was not contained in the
earlier exact confirmation. It therefore requires owner confirmation before
Change Update. The authorized return sequence, if confirmed, is Change Update
followed automatically by bounded Plan Review. No implementation, roadmap,
public CLI, distribution, mutation assistance, or other CLI candidate is
introduced.

## Feedback Item 1: Compare OpenSpec state and require real-agent outcomes

- **Source:** Owner feedback after the adversarial review.
- **Concern:** The Git candidate was selected without comparing OpenSpec
  artifact state, and synthetic fixtures plus one comprehension check do not
  demonstrate that agents become more efficient without losing quality,
  accuracy, safety, or consistency.
- **Assessment:** Confirmed. Structured OpenSpec state is explicitly consumed
  across more lifecycle workflows, has a smaller deterministic and safety
  surface, and supports a cleaner written-instructions-versus-CLI outcome test.
  Direct OpenSpec commands remain the strongest no-wrapper counterexample.
- **Response class:** `plan correction` within the owner's underlying bounded
  read-only CLI experiment.
- **Owner decision:** “Approve,” confirming the recommended comparison, use of
  the better-supported candidate, and synthetic plus repeated real-agent
  comparative evidence.
- **Authorized correction:** Select OpenSpec artifact-state inspection; preserve
  the local/read-only/non-authority/no-distribution boundaries; freeze at least
  three real snapshots with two fresh trials per condition; require condition-
  blind scoring, critical non-degradation, consistency, and at least 25-percent
  improvement on one reliable efficiency measure; define exact negative-result
  cleanup and lifecycle routes.
- **Preserved meaning:** One reversible standalone POC, evidence before
  retention, no implementation authority, no roadmap effect, no public CLI,
  and no promotion of another candidate.
- **Route:** Change Update followed automatically by bounded Plan Review.

## Bounded Correction Review

### Preflight

- **Return source:** Change Update after the owner-approved candidate
  comparison and evaluation correction.
- **Reviewed checkpoint:** `710e73b393e749d4a4733852aa878df2511fa498`,
  an unpublished amendment-safe `initiate:` checkpoint with no dependent
  commits.
- **Coverage:** Bounded. The protected outcome remains one reversible,
  project-local, read-only CLI experiment; the correction replaces the
  internal candidate and evaluation method within the exact owner-approved
  boundary.
- **Review mode:** Context-integrated Stage 1 followed by presiding Stage 2.
  The initial adversarial review already used the single isolated Stage 1 for
  this target and baseline; this bounded return does not dispatch a second
  isolated reviewer.
- **Archive applicability:** The five ADDED requirements remain archive-
  applicable only after positive delivery evidence, Change Review, and
  explicit Human Acceptance. A failed or inconclusive experiment must first
  withdraw or reframe the delta through Change Update.

### Stage 1: Correction and Counterevidence Review

1. **Field sufficiency — resolved.** The selected fields now map to structured
   OpenSpec sources repeatedly consumed across six lifecycle workflows. Task
   1.1 freezes the field-to-source/use matrix and the no-change alternative.
2. **Biased value comparison — resolved.** The plan compares the CLI with the
   smallest complete written procedure over three real snapshots, with two
   fresh trials per condition per scenario, counterbalanced ordering, one
   condition-neutral rubric, blind scoring, and a primary metric frozen before
   trials.
3. **Consistency and side-effect claims — resolved.** The source allowlist,
   noninteractive environment, identity binding, drift conflict, before/after
   state checks, and limits on total-system-efficiency claims are explicit.
4. **Git path semantics — removed from scope.** OpenSpec artifact state won the
   owner-approved candidate comparison. Git inspection is expressly deferred
   and unapproved.
5. **Success, failure, and parser ambiguity — resolved.** The plan defines one
   versioned schema family, distinct success/failure envelopes, fail-closed
   required-shape behavior, stable streams and exits, sanitized diagnostics,
   and no partial success.
6. **Negative-result lifecycle — resolved.** Safety and critical-accuracy
   failures stop immediately. Other failed or inconclusive gates return the
   owner choice to revise or remove; removal clears all experiment surfaces
   and Change Update withdraws or reframes the delta before renewed review.
7. **Outcome-evidence gap from Feedback Item 1 — resolved.** Synthetic proof
   gates the real-agent trial. Every retained trial in both conditions must
   independently pass critical accuracy, outcome, safety, gate, and authority
   requirements; matching a failed baseline cannot pass. Retention additionally
   requires at least 25-percent improvement on the predeclared primary reliable
   efficiency measure without worse omissions, corrections, or consistency.

The strongest remaining counterevidence is preserved as an experimental
outcome: direct OpenSpec JSON may already be sufficiently concise and
transparent that the wrapper adds maintenance without meaningful agent benefit.
The plan treats that result as a reason to remove, not reinterpret, the POC.

### Stage 2: Presiding Disposition

- **Artifact coherence:** Proposal, specification, design, and all 22 pending
  tasks describe the same OpenSpec-state command, evidence gates, authority
  boundary, and negative-result route.
- **Validation:** Strict validation passes for this change and for all active
  changes. The improvement-organization and OpenSpec feature-policy suites pass
  all six tests, and `git diff --check` is clean.
- **Acceptance preview:** Automated Evidence 1-3 are executable and Human
  Acceptance 1 remains expressly pending. The plan does not make retention,
  broader CLI value, or total-system-efficiency inevitable.
- **Disposition:** Stable. No blocking or advisory plan finding remains.

The plan is Apply-ready, but this review grants no implementation authority.
Execution requires a separate owner instruction and must preserve all stop
conditions and evidence gates above.

## Feedback Item 2: Use the real existing workflow as the control

- **Source:** Owner feedback after the OpenSpec-state correction.
- **Concern:** “Detailed written instructions” must mean the workflow
  instructions agents actually receive, not a newly authored command sequence
  created for testing.
- **Assessment:** Confirmed. A test-authored control would optimize or distort
  the status quo and could make the helper appear valuable by construction.
- **Response class:** `plan correction`.
- **Owner direction:** Simulate the status quo as closely as possible.
- **Authorized correction:** Freeze the exact checked-in `AGENTS.md`,
  Governance, Operations standard, and invoked lifecycle skill at each real
  repository commit. Give the control no extra field list, hint, lookup recipe,
  or command sequence. Let the treatment differ only by the local helper and
  its normal discoverability and usage guidance.
- **Preserved meaning:** Real-agent outcome evidence, identical task and
  configuration, synthetic safety gating, non-degradation, and explicit
  negative results remain required.

## Feedback Item 3: OpenSpec aggregation duplicates current CLI work

- **Source:** Owner's conditional approval and subsequent repository
  exploration.
- **Concern:** OpenSpec status is suitable only if agents currently reconstruct
  it from prose rather than already performing the task through OpenSpec CLI.
- **Assessment:** The condition failed. Initiate, Update, Execute, Plan Review,
  Change Review, and Complete already require structured OpenSpec status; the
  execution and completion paths also consume Apply instructions and their
  nested task/context fields. Archived delivery evidence confirms repeated real
  invocation. The proposed helper would aggregate an existing CLI task rather
  than establish a missing operational capability.
- **Response class:** `plan correction`.
- **Disposition:** Reject OpenSpec artifact-state aggregation as this POC's
  implementation candidate. Preserve it only as considered counterevidence.
- **Affected surfaces:** Candidate rationale, requirements, architecture,
  fixtures, real-agent scenarios, evidence claims, tasks, and exclusions.

## Feedback Item 4: Phase qualification is not a safe full CLI target

- **Source:** Owner question during candidate reconsideration.
- **Concern:** Workflow phase qualification might be a more useful target.
- **Assessment:** A narrow frame-completeness or route-consistency validator is
  technically possible, but current phase exists only in conversation and
  intent, materiality, protected meaning, and authority require judgment.
  Earlier isolated reader evidence also found no material ambiguity in the
  current written route. Automating the full result would risk false authority;
  the narrow validator lacks sufficient present burden evidence.
- **Response class:** `no change` for this POC.
- **Disposition:** Reject phase qualification as the current implementation
  target without foreclosing separately evidenced future research.

## Feedback Item 5: Continue with Git operations

- **Source:** Owner Direction: “Ok let’s continue with git operations.”
- **Assessment:** Qualified as a correction within the original standalone
  outcome. Git checkpoint facts are still reconstructed through ordinary
  written workflow instructions and commands, but the initial review's field,
  parser, consistency, and measurement findings remain binding.
- **Response class:** `plan correction`.
- **Changed protected meaning:** Replace OpenSpec artifact-state aggregation
  with a narrow Git initial-checkpoint inspector. Use only fields traced to
  current checkpoint instructions; implement exact contained/parser/failure
  behavior; test against the untouched real workflow.
- **Preserved protected meaning:** One reversible project-local read-only POC;
  evidence before retention; synthetic proof before agent trials; repeated
  condition-blind real-agent comparison; critical non-degradation; 25-percent
  predeclared primary efficiency threshold; explicit removal/revision route;
  no public CLI, distribution, roadmap, mutation, acceptance, or next-candidate
  authority.
- **Affected existing paths:** `proposal.md`,
  `specs/checkpoint-operational-inspection/spec.md`, `design.md`,
  `tasks.md`, and this `plan-review.md`.
- **Evidence consequences:** OpenSpec-specific composition and fixtures are
  invalidated. Automated Evidence labels remain stable but now cover Git
  exactness, true-status-quo agent outcomes, and governance/distribution
  boundaries. Human Acceptance 1 remains pending and asks whether the observed
  Git-helper outcome justifies retention.
- **Specification classification:** The change still adds behavior, so
  `skip_specs` remains absent. Five ADDED requirements remain under the same
  capability. They are archive-applicable only after positive evidence,
  Change Review, and explicit Human Acceptance; negative or inconclusive
  evidence must withdraw or reframe the delta first.
- **Risk and permission consequences:** The correction introduces no remote,
  mutation, external, installed, roadmap, release, or deployment authority.
  It retains local parser, filesystem observation, concurrency, privacy, and
  experimental-cost risks with explicit mitigations and stops.
- **Validation dependencies:** Exact-version preflight, structured status and
  Apply task inventory, direct delta inspection, strict target/all-change
  validation, focused organization/feature-policy checks, and
  `git diff --check`.
- **Route:** Change Update followed automatically by bounded Plan Review.

## Bounded Git-Candidate Correction Review

### Preflight

- **Entry provenance:** Automatic handoff from Change Update.
- **Reviewed checkpoint:** `378c1f6314ca387009edf6d92fccd04be915294e`,
  tree `ee7b5588ceb47cff3fc2becde2517c1f291aa8f9`; clean,
  unpublished dependency-free `HEAD`.
- **Review baseline:** The original adversarial Git review and its six
  findings, plus the later stable OpenSpec-candidate checkpoint
  `8c3ebd586bf6b02ca10fb3e2688a033901e84eaf`.
- **Coverage:** `bounded`. The owner-approved outcome remains one reversible
  project-local read-only inspection POC. The mechanism returns to the
  originally reviewed Git surface, narrowed by the original findings; the
  control and evidence design change only within the fully enumerated plan
  paths and effects.
- **Rigor and Stage 1:** Focused, context-integrated. Parser, concurrency,
  privacy, and experimental-validity risks remain material but are known,
  reversible, directly testable, and bounded. The initial adversarial review
  already used the run's single isolated Stage 1; no reviewer is redispatched.
- **OpenSpec:** Exact version 1.8.0 preflight and Doctor pass. Status reports
  all four planning artifacts done, `isPlanningComplete: true`, and all 26
  tracked tasks pending. Target and all-active strict validation pass.
- **Roadmap and overlap:** Standalone change with no active roadmap or roadmap
  effect. The change owns only its schema-reported planning paths and review
  record; the worktree is clean and no concurrent edit or dependency affects
  the reviewed claims.
- **Archive applicability:** Direct delta inspection reports five ADDED
  requirements under new capability `checkpoint-operational-inspection`;
  no accepted counterpart or `skip_specs` marker exists. The delta is
  archive-applicable only after positive evidence, Change Review, and explicit
  Human Acceptance. Failed or inconclusive evidence must withdraw or reframe
  it through Change Update first.

### Stage 1: Focused Challenge

1. **Field sufficiency — resolved.** The design fixes a field-to-current-
   workflow-use/consequence matrix for root, version provenance,
   branch/detached and `HEAD`/unborn state, complete retained path state,
   submodule flags, and identity availability. Parent/tree, candidate paths,
   remotes, publication, and amendment decisions are expressly removed. No
   implementation task may alter the field set without Change Update.
2. **Fair baseline and real outcomes — resolved.** The control receives the
   untouched checked-in workflow, not a test-authored recipe. Matched treatment
   repositories differ only by experimental helper/discoverability surfaces;
   workflow files and task-relevant state must be byte-identical. At least 12
   fresh counterbalanced trials use one frozen configuration and blind rubric.
3. **Efficiency validity — resolved.** One reliable primary measure and its
   25-percent threshold are frozen before trials. Every trial independently
   passes critical gates; a failed control cannot establish benefit. Internal
   Git subprocesses and implementation, test, and documentation size remain
   visible, so one wrapper invocation cannot masquerade as total-system
   efficiency.
4. **Consistency and side effects — resolved.** The exact local command classes
   are fixed, optional mechanisms are contained, remote commands are
   prohibited, subprocess use is tested, before/after identities are bound,
   repeated snapshots must match, and ABA/post-return limitations remain
   explicit. Claims are limited to the exact tested Git version and observed
   invariants.
5. **Path and parser semantics — resolved.** Arbitrary candidate paths are
   absent. Strict byte-to-UTF-8 handling, JSON escaping, rename/copy endpoints,
   unmerged and submodule records, unknown-data failure, hostile inputs, and
   unsupported-version behavior are specified and tasked.
6. **Failure and governance behavior — resolved.** The schema family,
   handled-result streams, exits, sanitized diagnostics, no-partial-success
   rule, temporal limitation, and prohibited ownership, overlap, action,
   publication, amendment, authority, lifecycle, acceptance, and mutation
   conclusions are exact.
7. **Negative-result route — resolved.** Synthetic safety blocks agent trials.
   Critical failures stop with exact state. Other failed or inconclusive gates
   return revise/remove choice; removal clears all experiment surfaces and
   Change Update withdraws or reframes the delta before renewed review.
8. **Candidate selection — resolved.** OpenSpec aggregation is rejected because
   current agents already use its structured CLI sources. Full phase
   qualification is rejected because conversation and authority remain
   judgment-bearing and current evidence does not establish a narrow
   validator's burden. Git remains the only implementation candidate.

The strongest counterevidence remains live: current agents may already use one
ordinary status command efficiently, freshness may justify repeated reads, and
the wrapper's parser and maintenance surface may outweigh any agent-visible
benefit. The plan makes removal the required outcome if the predeclared
comparative gates do not overcome that evidence.

### Stage 2: Presiding Disposition

- **Plan coherence:** Proposal, five ADDED requirements, design, documentation
  plan, 26 tasks, evidence labels, and Human Acceptance describe the same
  narrow Git inspector, actual-workflow control, retention gates, and
  failure/removal route.
- **Simpler complete alternatives:** Ordinary Git under the current workflow
  and no change are preserved as the experimental control and possible final
  result. Documentation-only treatment is rejected for this POC because it
  cannot test structured aggregation, but no helper is retained merely because
  it was implemented.
- **Evidence preview:** Automated Evidence 1 directly proves exactness,
  containment, and no mutation before human trials. Automated Evidence 2
  measures real task outcomes, critical non-degradation, consistency, primary
  efficiency, hidden subprocess work, and maintenance. Automated Evidence 3
  protects governance and distribution boundaries. All are feasible and
  proportionate. Human Acceptance 1 remains explicitly pending after Change
  Review.
- **Validation:** Exact-version preflight, direct delta inspection, strict
  target/all-change validation, the six focused organization/feature-policy
  tests, and `git diff --check` pass.
- **Disposition:** Stable. No blocking or advisory plan finding remains.

The corrected plan is Apply-ready. This review grants no implementation,
agent-trial, acceptance, completion, publication, or distribution authority.
Change Execute requires a separate owner instruction.
