# Plan Review

## Review frame

- **Target:** `experiment-exact-path-checkpoint-preview`
- **Immutable plan checkpoint reviewed:** `a52730f`
- **Plan baseline:** new standalone change; no prior stable plan
- **Changed capability:** eight `ADDED` requirements for
  `exact-path-checkpoint-preview`; no accepted-spec counterpart and no
  `skip_specs` marker
- **Preflight:** new, Focused, isolated Stage 1 required
- **Producer:** `gpt-5.6-sol` at high reasoning, resolved from the current Codex
  configuration after supplying `/home/ubuntu/.codex` explicitly
- **Selected and requested Stage 1 reviewer:** `gpt-5.6-sol` at xhigh reasoning
- **Actual reviewer runtime:** not exposed by the reviewer interface
- **Validation supplied to Stage 1:** OpenSpec 1.8.0 status complete, strict
  validation passed, eight focused tests passed, and `git diff --check` passed

## Stage 1 findings and Stage 2 dispositions

### PR-1 — Terminal removal left accepted deltas possible

- **Severity:** Critical
- **Finding:** The failed, inconclusive, or owner-rejected path removed the
  implementation but left eight `ADDED` delta requirements available for
  archive. It also removed focused tests before preserving the evidence needed
  to establish why removal was required.
- **Stage 2 disposition:** Accept as a plan correction. Collect and preserve
  focused evidence before deletion. After deletion, prove implementation and
  permanent-surface absence. Then route through Change Update to withdraw the
  delta, set `skip_specs: true`, and return through Plan Review and Change
  Review before acceptance or archive.
- **Affected surfaces:** proposal acceptance plan, retention requirement,
  migration/removal design, terminal tasks, evidence, review route, and archive
  applicability.

### PR-2 — Git observation was not structurally contained

- **Severity:** High
- **Finding:** `GIT_OPTIONAL_LOCKS=0` and a command allowlist did not exclude
  FSMonitor callbacks, hooks/config includes, lazy fetch, external filters and
  attributes, replacement objects, grafts, alternates, or partial-clone
  behavior.
- **Stage 2 disposition:** Accept as a plan correction. Inherit no `GIT_*`
  variables, force a contained Git environment, reject repository-local
  callback and partial-clone configuration, replacement refs, grafts, and
  alternates, and add hostile-configuration fixtures that must fail before the
  preview observations run.
- **Affected surfaces:** command design, read-only requirement, tests,
  failure/recovery behavior, security and external-effect evidence.

### PR-3 — The retention gate could reward wrapper compression

- **Severity:** High
- **Finding:** One agent call could hide more Git subprocess work while elapsed
  time, residual work, and maintenance cost regressed. Six matched scenarios
  and twelve calls support only a bounded feasibility result, not automatic
  retention or a general efficiency claim.
- **Stage 2 disposition:** Accept as a plan correction. Seal condition-neutral
  facts and scoring before implementation, balance condition order, score
  blindly and deterministically, require correctness and safety first, prevent
  a tool-call-only pass when elapsed time, internal Git work, residual work, or
  maintenance materially regresses, and leave final retention to explicit
  owner acceptance after Change Review.
- **Affected surfaces:** experimental protocol, retention requirement, tasks,
  evidence, Human Acceptance, limitations, and terminal route.

### PR-4 — Result-state boundaries were ambiguous

- **Severity:** Medium
- **Finding:** Several malformed, unavailable, contradictory, and caller-owned
  states could be labeled inconsistently.
- **Stage 2 disposition:** Accept as a plan correction. Freeze the closed table:
  malformed or absent required input is `failure`; an explicit acceptable
  caller-owned unknown is `unresolved`; supplied/observed contradiction or
  drift is `conflict`; and `preview` is available only when caller-state
  vocabulary is acceptable and observations agree. Every preview remains
  unverified and non-authorizing.
- **Affected surfaces:** request/result contract, requirements, tests, parser,
  oracle, and acceptance evidence.

### PR-5 — A create-only experiment is the credible simpler alternative

- **Severity:** Medium
- **Finding:** Amend previewing adds publication/dependency qualification that
  is outside the mechanical question. Create-only plus mechanical stops tests
  the core efficiency hypothesis with less risk and less supplied context.
- **Stage 2 disposition:** Pending owner decision, then accepted. The owner
  stated exactly: **“Create only is approved.”** The correction removes amend,
  publication-safety inputs, amend scenarios, and amend acceptance claims while
  preserving create previews, mechanical stops, the direct comparison, the
  predecessor dependency, and all non-authority and permanent-surface limits.
- **Affected surfaces:** all planning artifacts and evaluation fixtures. No
  implementation, roadmap, distribution, or permanent-documentation effect is
  authorized.

## Consolidated correction packet

- **Classification:** same-outcome complete-plan correction
- **Authority:** automatic Plan Review Stage 2 route plus the owner's exact
  create-only confirmation
- **Changed protected meaning:** support and evaluate only new checkpoint
  creation; add structural Git containment, a closed result-state table,
  neutral balanced scoring, an owner retention decision, and a complete
  removal/delta-withdrawal route
- **Preserved protected meaning:** one small read-only exact-path mechanical
  preview; no Git mutation or governance decision; direct instruction-versus-
  command comparison; standalone status; predecessor acceptance dependency;
  no permanent kit-facing retrospective, documentation, instruction,
  distribution, or discovery surface
- **Authorized paths:** this record plus existing `proposal.md`, `design.md`,
  `tasks.md`, and `specs/exact-path-checkpoint-preview/spec.md`
- **Validation dependencies:** OpenSpec 1.8.0 preflight, status, delta inventory,
  direct accepted-spec counterpart check, strict validation, focused plan
  checks, forbidden-surface inspection, and `git diff --check`
- **Route:** Change Update, then bounded Plan Review. No execution authority is
  granted. Change Execute remains blocked until the predecessor terminal
  removal receives explicit owner acceptance and lifecycle resolution.

## Update return and bounded review

### Change Update return

- **Run base and prior checkpoint:** the immutable parent of `a52730f`; prior
  plan checkpoint `a52730f`
- **Implemented findings:** PR-1 through PR-5
- **Changed paths:** `proposal.md`, `design.md`, `tasks.md`,
  `specs/exact-path-checkpoint-preview/spec.md`, and this review record
- **Requirements classification:** changed from eight to nine `ADDED`
  requirements because terminal delta withdrawal is now an explicit
  requirement; there remains no accepted-spec counterpart and `skip_specs`
  remains absent while retained behavior is still proposed
- **Invalidated claims:** create-or-amend support; caller-supplied publication
  qualification; the original result-state ambiguity; automatic threshold
  retention; and implementation removal without delta withdrawal
- **Preserved claims:** standalone status, predecessor acceptance dependency,
  read-only exact-path preview, non-authority boundary, direct comparison,
  no permanent documentation or distribution, and no implementation authority
- **Proof and acceptance effects:** hostile Git conditions and closed result
  transitions become required proof; comparison facts and scoring are neutral
  and balanced; the feasibility gate cannot pass through wrapper compression;
  retention remains pending explicit owner acceptance after Change Review
- **Failure and recovery effects:** focused evidence precedes deletion;
  executable absence follows deletion; Change Update removes deltas and adds
  `skip_specs: true`; Plan Review and Change Review repeat before acceptance or
  archive
- **Limitations:** the twelve-call result remains a bounded local feasibility
  test; contained Git rejection deliberately excludes repositories whose local
  configuration or topology could invoke callbacks or retrieve objects

### Bounded Plan Review result

- **Review checkpoint:** `210239f`, the Change Update return on the same
  dependency-free unpublished planning run
- **Scope and Stage 1:** Focused bounded recheck of PR-1 through PR-5 and their
  directly affected claims; context-integrated review was sufficient because
  the isolated Stage 1 concern set and correction packet were fixed. No new
  isolated reviewer was dispatched.
- **Archive applicability:** OpenSpec 1.8.0 reports nine `ADDED` requirements
  for a capability with no accepted-spec counterpart. The complete scenario
  inventory was inspected directly; no `MODIFIED`, `REMOVED`, or `RENAMED`
  counterpart can be omitted. `skip_specs` correctly remains absent for the
  retained-result plan. The terminal-removal branch now requires a later
  Change Update to remove this delta and add `skip_specs: true` before archive.
- **Finding resolution:** PR-1 through PR-5 are resolved. Create-only is
  coherent across proposal, design, tasks, and specification; Git containment
  is structural and testable; the result-state table is closed; the comparison
  is neutral, balanced, and resistant to wrapper-only compression; and final
  retention remains an owner decision after Change Review.
- **Validation:** existing-change preflight ready with OpenSpec 1.8.0 and a
  healthy Doctor result; planning status complete; strict change validation
  passed; the accepted-spec counterpart is absent; the applicable three-test
  planning-evidence suite passed; forbidden permanent-surface search found no
  reference; and `git diff --check` passed.
- **New findings:** None.
- **Stage 2 decision:** The corrected plan is stable and Plan Review passes.
  This does not authorize implementation, retention, acceptance, completion,
  archive, push, publication, or any roadmap effect.
- **Remaining gate:** Change Execute must stop until the predecessor terminal
  removal has explicit owner acceptance and completed or otherwise resolved
  lifecycle status. Execution then requires a separate qualified invocation.

## Human alignment review after predecessor completion

### Review Preflight

- **Entry provenance:** Human. The owner requested confirmation that this plan
  remains completely aligned with the archived `evidence-led-cli-assistance`
  hypothesis and asked for the failed predecessor's drift to be used as
  counterevidence before continuation.
- **Target and checkpoint:** Complete standalone plan at `c175d19`; current
  repository `HEAD` is clean `c0a3c5d`.
- **Review baseline:** The stable bounded Plan Review result above. The archived
  CLI-assistance packet, the completed predecessor at
  `openspec/changes/archive/2026-08-18-experiment-governable-checkpoint-interpreter/`,
  and the predecessor's Git correction sequence are primary evidence for this
  alignment question.
- **Coverage:** `bounded`. The current plan and its effects are known and no
  planning artifact changed after `c175d19`; the later `c0a3c5d` predecessor
  completion changes one dependency fact and exposes the requested comparison.
- **Rigor:** Deep challenge. The experiment is reversible and project-local,
  but the control/treatment contrast, causal usefulness of a small agent sample,
  and protection against result-driven revision interact consequentially. A
  read-only OpenSpec Explore probe was composed in this presiding context.
- **Stage 1 mode:** Context-integrated, as required for a human review entry.
  No isolated reviewer was dispatched.
- **OpenSpec and overlap:** Exact OpenSpec 1.8.0 preflight and Doctor are
  healthy; Status reports every planning artifact complete; structured Show
  reports nine `ADDED` requirements with no accepted counterpart; strict
  validation passes; and no unrelated working-tree dirt exists.

### Feedback Item 1: Confirm complete alignment with the evidence-led CLI hypothesis

- **Source:** Owner request in this human review entry.
- **Claim assessed:** The current plan should be a bounded, clear, promising,
  low-risk proof of whether a deterministic CLI can reduce agent work compared
  with written instructions, and it should prevent the predecessor's drift from
  recurring.
- **Assessment:** Partially confirmed. The selected create-only preview is the
  checkpoint packet's named `exact preview` candidate, remains read-only and
  project-local, keeps governance judgment outside the command, compares the
  command with the written procedure, measures wrapper-hidden work, and has a
  removal route. These are materially aligned improvements over the
  predecessor. Complete alignment is not yet established because Review
  Findings 6-8 leave the experimental contrast, terminal revision boundary,
  and current dependency fact inaccurate or incomplete.
- **Disposition:** `accept`; `plan correction`; pending owner decision on the
  consolidated correction below.
- **Roadmap effect:** None. The experiment remains a legitimate standalone
  change and no active roadmap relationship is claimed.

### Predecessor failure trace and supported drift explanation

The predecessor did not fail because deterministic CLI assistance was disproved.
Its final admissible result was `comparative value unproved`, followed by
terminal removal. The strongest supported trace is:

`small evidence-gated CLI candidate -> owner-approved reusable complete-procedure
interpreter -> model, schema, projection, overlay, and evolving benchmark ->
positive evidence invalidated by incomplete model coverage -> final schedule
became inadmissible -> value unproved and implementation removed`.

The drift was not an unauthorized agent expansion. The archived disposition and
successive owner decisions explicitly approved the broader interpreter and its
corrections. The supported contributing defects were instead:

- the experimental identity was not operationally fixed: optional discovery
  later became mandatory packet consumption, efficiency-first scoring became
  correctness-first, synthetic fixtures became historical real work, lifecycle
  output was later narrowed back to Git-only output, and the model changed after
  a positive comparison;
- generalization preceded evidence: initial Plan Review itself found that the
  schema, model, projections, and reusable conversion method exceeded evidence
  from one consumer, but preserved much of that surface;
- mechanism, coverage, and evaluation co-evolved after observed failures, so
  each correction invalidated earlier proof and created another opportunity for
  benchmark or integration defects; and
- a true no-further-revision rule arrived only after several restoration and
  correction cycles. The final epoch then failed its frozen admissibility rule
  and correctly removed the experiment.

No evidence supports a private-reasoning or intent claim. This is an
artifact-and-Git-supported explanation of the observable scope and protocol
sequence.

### Review Finding 6: The control/treatment contrast is not exact

- **Severity:** High.
- **Finding:** The plan says `ordinary instruction use` versus `command use`,
  but it does not freeze what written instructions each agent receives, how the
  treatment request is produced, whether the control receives the same
  serialized facts, or when end-to-end cost measurement starts. Because the
  request already contains expected repository state, exact paths, evidence
  dependencies, validation, invalidation, and caller-owned facts, treatment-only
  harness assembly could create the apparent efficiency improvement before the
  command runs. Conversely, requiring the treatment agent to construct an
  unstated request could measure an accidental interface burden. Neither result
  would answer the owner's prompt-versus-CLI hypothesis cleanly.
- **Evidence:** `proposal.md` Automated Evidence 3; `design.md` request contract
  and comparison decision; tasks 1.3-1.4 and 4.1-4.5. The predecessor repeatedly
  stopped on unequal or missing treatment packet production, including its
  historical packet-path and shared-facts corrections.
- **Disposition:** `accept`; blocking `plan correction`.
- **Required correction:** Before implementation, freeze one condition-neutral
  facts artifact and two exact agent packets. Both conditions receive the same
  qualified facts and answer obligation. The control receives the canonical
  written mechanical procedure as prompt material and no preview command; the
  treatment receives the preview invocation contract and no hidden oracle or
  precomputed preview. If serialization is supplied by the harness, the same
  serialized facts are available to control and its production cost is counted;
  otherwise both agents perform equivalent preparation. Measure from packet
  delivery through final scored output, including request preparation, agent
  calls, command-internal Git subprocesses, corrections, and residual work.

### Review Finding 7: The terminal rule still leaves a protocol-salvage loophole

- **Severity:** High.
- **Finding:** The plan requires removal after a failed or inconclusive result
  and forbids revising the mechanism into the same retained result. It does not
  expressly prohibit revising the corpus, prompt packets, request producer,
  model/configuration, scorer, metrics, thresholds, schedule, admissibility
  rules, or treatment contract after the first comparative call. Those were the
  principal observable revision surfaces in the predecessor.
- **Evidence:** The current retention and terminal-removal requirements,
  `design.md` comparison and terminal decisions, and tasks 4.1-4.6. The
  predecessor's Git sequence records multiple plan revisions after scheduled
  evaluation started before its late terminal boundary.
- **Disposition:** `accept`; blocking `plan correction`.
- **Required correction:** Make the protocol seal irreversible within this
  change after the first comparative call. Any gate failure, unavailable or
  inadmissible required call, imbalance, unclassified harness/runtime failure,
  or discovered need to change the command, request, facts producer, corpus,
  oracle, prompts, model/configuration, scorer, metric, threshold, schedule, or
  admissibility rule makes the result inconclusive and activates removal. A
  materially revised hypothesis may proceed only as a separately authorized new
  change that preserves this run as counterevidence.

### Review Finding 8: The predecessor dependency is resolved but the plan says it is open

- **Severity:** Medium.
- **Finding:** `proposal.md`, `design.md`, task 1.1, and the earlier Plan Review
  result say the predecessor still awaits owner acceptance. Current `HEAD`
  `c0a3c5d` records explicit acceptance, task waivers, successful archive, zero
  synchronized deltas, and no retained implementation or permanent surface.
- **Disposition:** `accept`; `plan correction` to current facts, with no change
  to the dependency rule itself.
- **Required correction:** Record the dependency as satisfied by `c0a3c5d`,
  retain execution-time verification that the archived removal and absent
  accepted capability still hold, and remove present-tense statements that
  execution remains blocked on an outstanding acceptance decision.

### Simpler-complete-alternative and evidence-led-development assessment

After these corrections, the current create-only preview remains the credible
simpler complete alternative. A facts-only inspection would not test whether a
drift-sensitive operation preview replaces the written mechanical procedure;
an initial commit transaction would add mutation risk before read-only value is
known; and another interpreter, generated reference, overlay, plugin, or general
compiler would repeat the predecessor's unsupported generalization. The plan's
one script, one experimental directory, focused tests, no dependency, no
permanent documentation, and terminal removal boundary are proportionate.

The predecessor also supplies useful evidence for the broader archived
`evidence-led-development` hypothesis: distinguish observed failure from causal
inference, preserve invalidated positive runs as counterevidence, make the
smallest response a reversible experiment, and prevent evidence collection
from becoming repeated solution salvage. A reusable future improvement could
codify an experiment-integrity check covering a frozen intervention, comparator,
primary measure, admissibility rule, revision boundary, and `new experiment`
threshold. This review does not create or authorize that improvement.

### Consolidated Stage 2 correction and current result

- **Classification:** Same-outcome complete-plan correction; no roadmap effect.
- **Changed protected meaning:** Define the exact prompt-versus-CLI
  intervention and whole-task accounting; close every post-first-call protocol
  revision route inside this change; record the predecessor dependency as
  satisfied while retaining execution-time verification.
- **Preserved protected meaning:** One create-only, exact-path, structurally
  read-only project-local preview; no Git mutation or governance decision;
  correctness and safety before efficiency; frozen six-case bounded feasibility;
  explicit owner retention after Change Review; no accepted, permanent,
  distributed, or generalized surface without later authority.
- **Affected planning paths:** `proposal.md`,
  `specs/exact-path-checkpoint-preview/spec.md`, `design.md`, `tasks.md`, and this
  record. No implementation, roadmap, accepted-spec, documentation,
  distribution, acceptance, archive, push, or publication effect.
- **Evidence consequences:** Re-freeze the control/treatment packets and
  protocol before implementation; no comparative call has occurred, so no
  existing execution evidence is invalidated. Automated Evidence 1, 2, and 4
  remain planned unchanged; Automated Evidence 3 and Human Acceptance 1 gain a
  clearer interpretation and terminal history.
- **Authority and route:** The review request authorizes this record only. The
  exact correction requires owner confirmation, then Change Update -> Plan
  Review. Change Execute remains unauthorized until the corrected plan is
  stable and separately invoked.
- **Current result:** Not completely aligned and not stable for execution until
  the owner accepts, rejects, or revises this correction package.

### Owner decision and Change Update return

The owner selected **“Approve correction package”** in direct response to the
complete Stage 2 correction above. That decision authorizes the five named
planning and record paths and the Change Update -> Plan Review sequence only.
It grants no implementation, comparative call, retention, acceptance,
completion, archive, roadmap, distribution, push, publication, or external
authority.

Change Update applied Review Findings 6-8:

- the proposal, requirement, design, and task ledger now freeze one
  condition-neutral facts artifact and exact control/treatment packets before
  implementation, give both conditions the same facts and answer obligation,
  distinguish written-procedure control from preview-command treatment, expose
  no treatment-only oracle or precomputed preview, and count request production
  from packet delivery through final scored output;
- the first comparative call now irreversibly seals every named mechanism and
  protocol surface inside this change. Any failed, unavailable, inadmissible,
  imbalanced, or unclassified result, or need to revise a sealed surface, is
  terminally inconclusive and activates removal. A materially revised
  hypothesis requires a separately authorized new change that preserves this
  run as counterevidence; and
- predecessor checkpoint `c0a3c5d` is recorded as accepted and archived with
  zero synchronized deltas and no retained implementation, permanent guidance,
  or accepted capability. Execution retains a current-state verification task
  but no longer claims that an owner decision is outstanding.

The correction preserves create-only scope, exact ordered paths, structural
read-only containment, the closed result table, correctness and safety before
efficiency, the frozen six-case/twelve-call ceiling, explicit post-review owner
retention, standalone status, and all no-governance, no-mutation, no-permanent-
surface, and terminal-removal boundaries.

- **Immutable run base:** `827387a`, the manual review checkpoint.
- **Prior plan checkpoint:** `c175d19`; predecessor completion and dependency
  evidence at `c0a3c5d`; manual review at `827387a`.
- **Implemented labels:** Feedback Item 1 and Review Findings 6-8.
- **Changed paths:** `proposal.md`,
  `specs/exact-path-checkpoint-preview/spec.md`, `design.md`, `tasks.md`, and
  this review record.
- **Requirements classification:** Nine `ADDED` requirements remain for one new
  experimental capability; no accepted counterpart exists and `skip_specs`
  remains absent.
- **Invalidated claims:** The earlier plan's assertion that `ordinary
  instruction use` sufficiently defined the control, its narrower prohibition
  on mechanism-only salvage, and its statement that predecessor acceptance was
  outstanding.
- **Preserved proof and acceptance:** Automated Evidence 1, 2, and 4 retain
  their planned claims. Automated Evidence 3 now measures the exact whole-task
  contrast. Human Acceptance 1 remains a post-review retention decision and
  gains the terminal run history. No execution evidence exists to invalidate.
- **Security, permission, and external effects:** Unchanged. The command remains
  structurally read-only and non-authorizing; no new permission or external
  effect is introduced.
- **Limitations:** Twelve calls still support only bounded local feasibility.
  The terminal rule deliberately prefers an honest inconclusive removal over
  adapting this experiment after results.
- **Return route:** Automatic Plan Review Preflight. No execution authority is
  granted by this update.

### Bounded Plan Review after approved alignment correction

- **Entry provenance:** Automatic return from Change Update working commit
  `964f5c5`.
- **Review baseline and coverage:** Manual review checkpoint `827387a` and the
  stable pre-correction plan at `c175d19`; `bounded` coverage of the five exact
  changed paths and Review Findings 6-8.
- **Rigor and Stage 1:** Focused, context-integrated challenge. The correction
  changes consequential comparison and stop semantics, but its surfaces,
  evidence dependencies, and preserved meaning are exact, reversible, and
  directly inspectable. No isolated reviewer was dispatched.

Review Finding 6 is resolved. The proposal, requirement, design, and tasks now
define the intervention rather than naming only its conditions. Every scenario
has one sealed condition-neutral facts artifact and the same answer obligation.
Control receives the applicable canonical written mechanical procedure and no
preview command. Treatment receives the preview invocation contract and no
hidden oracle, expected result, or precomputed preview. Equivalent facts and
request production are visible to both conditions, their cost is counted, and
measurement runs from packet delivery through the final scored output. The
command remains the only treatment-specific mechanism.

Review Finding 7 is resolved. The mechanism and the complete comparative
protocol freeze before implementation, and the first comparative call makes
that seal irreversible inside this change. Failure, missing or inadmissible
required output, imbalance, an unclassified harness/runtime event, or a need to
change any named command, input, corpus, oracle, packet, configuration, scorer,
measure, threshold, schedule, or admissibility field is terminally
inconclusive. The existing removal and delta-withdrawal route applies; any
materially revised hypothesis must use a separate authorized change and retain
this run as counterevidence.

Review Finding 8 is resolved. Proposal, design, and task 1.1 identify
`c0a3c5d` as the accepted archived predecessor completion. Direct repository
inspection confirms the dated archive exists, the active predecessor path and
accepted capability are absent, the experimental command is absent, and no
permanent capability survived. Task 1.1 proportionately re-verifies that state
at execution rather than preserving a false outstanding owner-decision gate.

The simpler-complete-alternative decision remains sound. A facts-only view
would not test drift-sensitive operation previewing, an initial transaction
would introduce mutation before read-only value is known, and a model,
projection, overlay, plugin, or broader interpreter would repeat unsupported
generalization. One create-only script and one sealed bounded comparison remain
the smallest complete test of the approved hypothesis.

- **Archive applicability and feature policy:** OpenSpec 1.8.0 reports nine
  coherent `ADDED` requirements, including the corrected retention requirement
  and its three scenarios. No accepted `exact-path-checkpoint-preview`
  counterpart exists. No `MODIFIED`, `REMOVED`, or `RENAMED` scenario can be
  omitted, and absent `skip_specs` remains correct while retained experimental
  behavior is proposed. Terminal removal still requires a later Change Update
  to delete the delta and add `skip_specs: true` before archive.
- **Evidence and acceptance preview:** Automated Evidence 1, 2, and 4 remain
  clear, feasible, and unchanged. Automated Evidence 3 now has an exact primary
  contrast, measurement boundary, guardrails, twelve-call ceiling, and terminal
  interpretation. Human Acceptance 1 remains an explicit post-Change-Review
  retention decision with raw measures, counterevidence, maintenance cost, and
  small-sample limits; no acceptance is inferred.
- **Validation:** Exact-version preflight and Doctor are healthy; all four
  schema artifacts are complete; strict change validation passes; direct
  accepted-spec counterpart inspection is empty; eight focused feature-policy,
  documentation, and project-evidence tests pass; predecessor terminal-state
  checks pass; and `git diff --check` passes.
- **New findings:** None.
- **Stage 2 result:** Feedback Item 1 and Review Findings 6-8 are resolved. The
  corrected plan is completely aligned with the bounded archived CLI-assistance
  hypothesis, stable, and Apply-ready. This result does not authorize Change
  Execute, implementation, comparative calls, retention, acceptance,
  completion, archive, roadmap mutation, distribution, push, publication, or
  any external effect. Change Execute requires a separate qualified owner
  invocation.
