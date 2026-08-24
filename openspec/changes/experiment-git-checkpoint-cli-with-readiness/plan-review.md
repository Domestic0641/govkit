# Plan Review

## Review setup

- **Entry:** Automatic handoff from Change Initiate.
- **Target:** `experiment-git-checkpoint-cli-with-readiness`, roadmap Item 3.
- **Immutable base:** `ba485b60622047a6ac6dc4dcc681a116cc28905e`.
- **Working plan checkpoint:** `8c0dd513d46dc6160ec938b210576ef5e2f02a8d`;
  tree `777594c17b1ca2277ab6f57e2ad8f25eea0be1b4`.
- **Review baseline:** None. This is the first complete plan.
- **Coverage:** `new`.
- **Rigor:** Adversarial premise review. The plan proposes a fourth attempt at
  an experiment whose three direct predecessors produced no admissible value
  result. The value premise, comparison design, safety contract, and stop
  baseline therefore require challenge before implementation.
- **Stage 1 mode:** One isolated, read-only reviewer with read-only Explore.
- **Profile:** `stage-1-reviewer`. Current Producer discovery returned
  `missing_codex_home`. The owner selected Producer `gpt-5.6-sol` low; that
  value is selected-only and non-actual. The profile mapped it to requested
  reviewer `gpt-5.6-sol` medium. The host did not independently expose the
  actual reviewer model or reasoning.
- **Packet:** The complete plan, roadmap Item 3, accepted exploration and
  readiness contracts, checkpoint procedure, three archived experiment
  records, and the active owner-readability plan for overlap.
- **Initial checks:** OpenSpec 1.8.0 reported a complete 29-task plan and five
  added requirements in one new capability. Strict validation passed. No
  accepted `git-checkpoint-create-preview` counterpart exists.

## Review Finding 1: The value gate is asserted rather than demonstrated

**Stage 1 concern:** The proposal calls another experiment the cheapest
faithful evidence but does not record current checkpoint frequency, maximum
plausible saving, total lifecycle cost, or the point at which the answer stops
being worth the work. Task 1.3 postpones that decision until execution. The
roadmap requires fresh justification and a return to Roadmap Develop when no
plausible result earns the experiment.

**Stage 2 assessment:** Confirmed. The three archived comparisons consumed
substantial apparatus and model-call work without an admissible value result.
They are counterevidence, not sunk-cost justification. A fresh repository
check also found 385 `roadmap:`, `initiate:`, `update:`, `execute:`, `review:`,
and `complete:` commits from 2026-08-01 through 2026-08-23. This is a high local
incidence of governed checkpoints, although it does not establish usage in
other projects. The only completed matched predecessor observations showed
treatment calls using one agent interaction versus one and two for controls,
with treatment around 11.4–12.0 seconds and controls around 17.6–17.7 seconds.
That sample was terminally inadmissible and supports only a plausible saving,
not an efficiency claim.

The observed recurrence and plausible one-interaction saving can earn one
final bounded attempt, but only if the plan turns its fourteen-call ceiling,
small implementation, qualification cost, maintenance cost, and early stop
into an explicit maximum-investment and break-even decision before build.

**Disposition:** Accept as a protected plan correction. The roadmap outcome and
CLI question remain unchanged. Change Update must record the current local
incidence and its limitation, the maximum experiment investment, the
conservative future-use horizon, the minimum break-even result, and a pre-build
valid stop if the projected command or apparatus exceeds that value.

**Affected surfaces:** Proposal value basis and Automated Evidence 1; design
value decision; tasks 1.3–1.4; evidence plan. The roadmap value premise remains
subject to Review Finding 6.

## Review Finding 2: The support gate omits shifted work

**Stage 1 concern:** Treatment needs a prepared versioned request containing
the snapshot, paths, validation, dependencies, and caller-owned facts, but the
support gate does not include condition-specific request preparation,
implementation, or recurring maintenance. Those costs are merely reported or
left to Human Acceptance even though the claim is reduced whole-task effort.

**Stage 2 assessment:** Confirmed. A command can reduce visible tool calls by
moving work into request construction, serialization, or maintenance. Such a
result would not answer the confirmed whole-task claim.

**Disposition:** Accept as a protected plan correction. Measure from qualified
fact availability through final usable answer in both conditions. Count every
condition-specific preparation action and recurring step. A `supported` result
must include a conservative break-even calculation using measured build,
apparatus, review, retained-test, and maintenance cost; if those costs cannot be
accounted for credibly, the complete comparison is `inconclusive` rather than
`supported`.

**Affected surfaces:** Proposal Automated Evidence 3 and Human Acceptance 1;
design packet equivalence, measures, support gate, and retention decision;
tasks 4.3 and 5.2–5.4.

## Review Finding 3: Two cases per class can hide a paired regression

**Stage 1 concern:** The support rule uses class medians across two paired cases.
One large improvement can hide one material regression, and the plan does not
require consistent paired direction.

**Stage 2 assessment:** Confirmed. With only two cases per class, a median does
not make discordant results interpretable. Adding enough calls to estimate
variance would work against the plan's proportional ceiling.

**Disposition:** Accept as a protected plan correction. Keep four cases and
eight scored calls, but require no material treatment regression in any pair
and the same favorable direction in both pairs of each class. Discordance is
`inconclusive`; it cannot be averaged into `supported`. Case selection and the
meaning of a material paired regression must be frozen before dispatch.

**Affected surfaces:** Design corpus, scorer, support criteria, and limitations;
tasks 4.2–4.4 and 5.4; Automated Evidence 3.

## Review Finding 4: The CLI contract leaves exactness and safety ambiguous

**Stage 1 concern:** Git exposes a staged path set, not the caller's staging
order, so ordered equality and “consequentially reordered” are undefined. The
plan also defers the request/result schema, encoding and size limits, safe Git
operation set, snapshot identity and precedence, diagnostics, exits, and race
boundary to implementation.

**Stage 2 assessment:** Confirmed. The current contract can reject harmless
caller ordering or permit incompatible implementations. It also overstates
what a read-only preview can guarantee after returning.

**Disposition:** Accept as a protected plan correction. The updated contract
must:

- compare the staged paths by byte-exact set equality while preserving the
  caller's exact order in output;
- encode each JSON path as its exact UTF-8 byte sequence, reject NUL and any Git
  path that cannot match that representation, and perform no normalization;
- freeze request/result versions, field types, closed vocabularies, byte and
  count limits, diagnostic classes, result-to-exit mapping, and error bounds;
- enumerate the code-owned Git operations and environment controls and require
  a direct safe inspection of local configuration before later Git commands;
- define the snapshot from repeated `HEAD` or unborn identity, ref identity,
  index identity, staged paths/diff identity, and relevant status; define
  conflict precedence; and
- state that any repository change after the final observation invalidates the
  preview and that the command does not close the later mutation race.

**Affected surfaces:** All five delta requirements, design command/safety
decisions, tasks 2.1–3.4, Automated Evidence 2, and `--help` proof.

## Review Finding 5: Removal after owner rejection is not lifecycle-complete

**Stage 1 concern:** The plan closes removal before delivery for a non-supported
result, but Human Acceptance occurs after Change Review and can newly reject a
supported retention candidate. It does not define the resulting plan update,
implementation removal, repeated proof/review, final owner decision, or honest
treatment of tasks that became inapplicable. A valid pre-score stop has the same
task-closure problem.

**Stage 2 assessment:** Confirmed. Completion requires one truthful final plan,
task ledger, delta classification, delivery, review, and acceptance result.
Unchecked tasks cannot silently become complete, and an owner rejection is a
direction to remove rather than final acceptance of an unreviewed removal.

**Disposition:** Accept as a protected plan correction. Define two complete
terminal families:

- A pre-score stop or non-supported delivery routes through Change Update to
  withdraw the delta, set `skip_specs: true`, and replace no-longer-applicable
  tasks with the exact terminal-removal/evidence work; then Plan Review, Change
  Execute, Change Review, and final Human Acceptance assess the removed state.
- A supported candidate reaches Change Review with implementation and delta.
  Owner retention acceptance can proceed toward completion. Owner rejection
  instead authorizes the same Change Update → Plan Review → Change Execute
  removal → Change Review sequence, after which Human Acceptance 1 asks the
  owner to accept the reviewed terminal removal and evidence account.

No task waiver, retained rejected delta, or unreviewed removal counts as a
terminal result.

**Affected surfaces:** Proposal Automated Evidence 1 and 4 and Human Acceptance
1; design terminal route; tasks 5.5 and section 6; task and evidence closure.

## Review Finding 6: The roadmap calls archived counterevidence active

**Stage 1 concern:** The roadmap says the OpenSpec-preflight positive control is
active. It is archived at
`openspec/changes/archive/2026-08-21-experiment-openspec-preflight-positive-control/`
with accepted terminal classification `invalid`.

**Stage 2 assessment:** Confirmed. This is a factual roadmap defect in evidence
used to justify Item 3. The completed invalid result strengthens the need for a
strict value and readiness gate but does not change the roadmap objective,
sequence, Item 3 identity, or boundaries.

**Disposition:** Strategic correction pending the owner-controlled roadmap
route. Recommend `update now`: Roadmap Develop should correct the evidence
status to archived/invalid, preserve the three terminal records as mandatory
counterevidence, and record that the fresh local incidence and bounded cost
gate still justify Item 3. Deferring or skipping would remove current roadmap
fit and its lifecycle effects from this change.

**Affected surfaces:** Roadmap evidence and constraints, Item 3 why-now basis,
and this plan's roadmap trace.

## Archive applicability

Independent inspection found no current archive-loss defect. OpenSpec 1.8.0
reports five purely `ADDED` requirements in one new
`git-checkpoint-create-preview` capability, no accepted counterpart exists, and
strict validation passes. A retained branch can archive the complete new
capability. Every removal branch must withdraw the whole delta and truthfully
set `skip_specs: true` before terminal completion.

## Required owner decision

The recommended correction preserves the confirmed outcome: one new read-only
create-preview candidate, one bounded final experiment, no scored retry, and
retention only after review and explicit acceptance. It changes the plan by
making the value gate evidence-backed, counting shifted and maintenance work,
requiring consistent paired results, specifying the exact CLI contract, and
closing both removal routes. It also corrects the stale roadmap evidence fact
without changing objective, sequence, or Item 3 boundaries.

- **Scope:** Correct Review Findings 1–5 in the complete plan and Review Finding
  6 in the roadmap; preserve the confirmed Item 3 outcome and exclusions.
- **Authority:** Exact owner confirmation is required because the corrections
  change protected evidence, acceptance, contract, and lifecycle meaning and
  include a roadmap edit.
- **Intended mutation surfaces:**
  `roadmaps/evidence-driven-experimentation-roadmap.md` and this change's
  `proposal.md`, `design.md`, `tasks.md`, delta specification, and
  `plan-review.md`.
- **Excluded authority:** Implementation, model calls, scored work, external
  effects, retention, acceptance, completion, push, or publication.
- **Requested sequence:** Roadmap Develop correction and review → Change Update
  correction → bounded Plan Review recheck → return the stable plan for a
  separate Change Execute decision.

## Current result

The plan is not stable. All six findings are material and unresolved pending
the exact owner decision above. No implementation or experiment authority is
available.

## Confirmed correction return

- **Owner authority:** “Apply reviewed corrections.”
- **Authorized sequence:** Roadmap Develop correction and review → Change
  Update for Review Findings 1–5 → bounded Plan Review recheck.
- **Roadmap result:** Review Finding 6 was corrected and passed bounded
  context-integrated Verification at commit
  `35b0c740062cd0c11b4aa119a890d7d5b3ca566b`.
- **Change Update base:** Trusted plan checkpoint
  `e44e0c855cfacf9020071cdf20cf67d9bfbff8bd`, with the reviewed roadmap
  correction as its successor.

The Change Update applies only Review Findings 1–5. The proposal and design now
bind the local incidence evidence and limitation, 2,000-use decision horizon,
four-hour total investment ceiling, fourteen-call ceiling, and pre-build
break-even stop. The comparison measures both conditions from qualified facts
through the final usable answer, includes shifted and lifecycle work, requires
consistent favorable paired direction with no material regression, and makes
unaccountable cost or pair discordance `inconclusive`.

The delta and design now freeze the request and result versions, field types,
closed values, UTF-8 byte and count limits, byte-exact staged-set comparison,
caller-order output, diagnostics, exits, direct local-config check, complete
allowed Git operation set and environment controls, repeated snapshot identity,
result precedence, and post-preview race boundary. The task ledger makes each
contract and comparison obligation executable.

The proposal, design, and tasks also define both truthful terminal families.
A pre-score stop or non-supported result requires a delta-withdrawing,
`skip_specs: true` Change Update and replacement terminal ledger before reviewed
removal. A supported candidate reaches Change Review; owner rejection then
authorizes the same corrected and reviewed removal route. Neither branch waives
tasks, retains a rejected delta, or treats unreviewed removal as accepted.

These corrections preserve the confirmed Item 3 outcome, four-case/eight-call
experiment, one bounded pre-score setup repair, no scored successor, and
retention only after review and explicit acceptance. Implementation, live
calls, experiment execution, retention, acceptance, completion, push, and
publication remain excluded. Resolution and plan stability are pending the
bounded Plan Review recheck.

## Bounded correction recheck

- **Entry:** Automatic return from the owner-confirmed Change Update.
- **Working update checkpoint:**
  `ce7022b4435c63abe9450242093a1d5f97fc2df8`.
- **Coverage:** `bounded`; Review Findings 1–5 and their named plan surfaces.
- **Rigor:** Focused challenge of the corrected value, comparison, contract,
  and terminal-route decisions.
- **Mode:** Context-integrated Stage 1 and presiding Stage 2. The initial
  isolated Stage 1 record remains part of the review evidence; this bounded
  recheck did not dispatch another isolated review.

The recheck found one narrow residual issue in Review Finding 4: the first
correction bounded total result bytes and diagnostic counts but did not freeze
every result-array count or enumerate the lifecycle message-prefix vocabulary.
The allowed same-run follow-up correction now closes nested objects, enumerates
the six accepted lifecycle prefixes, bounds every result collection and string,
and fixes the launcher-error byte limit. It changes no protected outcome,
comparison, lifecycle route, or implementation authority.

### Finding dispositions

- **Finding 1 — resolved:** The plan records 385 local checkpoints and the
  project-only limitation, treats predecessor observations as inadmissible,
  binds a conservative 2,000-use horizon, caps total effort at four hours and
  live calls at fourteen, and requires a plausible calculated break-even before
  build.
- **Finding 2 — resolved:** Both conditions now run from qualified facts to a
  final usable answer. The ledger includes condition-specific preparation,
  serialization, harness, interaction, correction, residual, Git, build,
  qualification, analysis, review, retained-test, and maintenance work;
  unaccountable cost forces `inconclusive`.
- **Finding 3 — resolved:** The four-case/eight-call ceiling is preserved while
  case selection and material regression are frozen before dispatch. Both
  pairs in each class must move favorably, no pair may regress materially, and
  discordance cannot be averaged into support.
- **Finding 4 — resolved:** Proposal, design, delta, and tasks consistently bind
  byte-exact staged-set equality with caller-order output, UTF-8 path fidelity,
  complete schema and resource bounds, diagnostics and exits, direct local-
  config inspection, the complete allowed Git operation/environment set,
  repeated snapshot identity and precedence, and the post-preview race.
- **Finding 5 — resolved:** Every pre-score stop and non-supported result enters
  a delta-withdrawing, `skip_specs: true` Change Update before reviewed removal.
  A supported candidate reaches Change Review; owner rejection then authorizes
  the same correction, execution, review, and final acceptance route. No task
  waiver or unreviewed removal is terminal.
- **Finding 6 — resolved upstream:** The roadmap evidence status and value basis
  were corrected and passed bounded Verification at `35b0c740062cd0c11b4aa119a890d7d5b3ca566b`.

Strict OpenSpec validation passes with 29 unchecked implementation tasks and
five purely `ADDED` requirements in the new
`git-checkpoint-create-preview` capability. No accepted counterpart exists, so
the retained route remains archive-complete; every removal route still requires
the whole delta to be withdrawn before completion. Diff checks pass and the
correction touches only the five authorized change-plan files.

## Final Plan Review result

The corrected plan is **stable and Plan-Reviewed**. It preserves the confirmed
Item 3 outcome and exclusions while resolving all six findings. The next
eligible lifecycle action is a separate owner-authorized Change Execute.
Implementation, model calls, experiment execution, retention, acceptance,
completion, push, and publication remain unauthorized.

## Terminal-removal correction packet

- **Source:** Change Execute Findings 1–2 after the valid pre-score stop.
- **Owner confirmation:** “Authorize removal-plan update.”
- **Changed protected meaning:** The planned build and comparison route is
  replaced by its predeclared terminal-removal route. The experimental CLI,
  focused test, and complete delta must be removed; `skip_specs: true` records
  that the terminal outcome changes no accepted behavior contract.
- **Preserved protected meaning:** Roadmap Item 3's objective, identity,
  sequence, dependencies, boundaries, evidence honesty, independent review,
  explicit acceptance, and prohibition on unsupported retention remain
  unchanged. No generation or comparison exists.
- **Affected paths:** Existing proposal, design, tasks, delta, `.openspec.yaml`,
  this review record, `findings.md`, and `evidence.md`. Later delivery removes
  only the experimental CLI and focused test while preserving sanitized
  change-local evidence.
- **Consequences:** Implementation and comparison proof are replaced by
  removal, absence, validation, review-evidence, and Human Acceptance
  preparation. No roadmap strategy, accepted spec, installed Kit surface,
  distribution, external effect, push, publication, acceptance, or completion
  is authorized.
- **Validation and evidence dependencies:** OpenSpec 1.8.0 status and strict
  validation; direct delta/accepted-spec comparison; stopped execution paths;
  zero-call ledger; change-local apparatus and tests; root, Kit, distribution,
  documentation, test-inventory, and Git state.
- **Authorized sequence:** Change Update, automatic Plan Review, then only
  after plan stability a separately authorized/resumed Change Execute removal,
  automatic Change Review, Human Acceptance 1, and completion.
- **Plan Review status:** Pending automatic review of this correction.

## Owner override and resumed-experiment correction packet

- **Source:** Owner Direction after the stable terminal-removal plan.
- **Owner decision:** “Resume and waive both gates.”
- **Waived prerequisites:** Prospective pre-build estimate timing and
  independently verified actual model/reasoning/runtime identity for this
  exact change and resumed bounded experiment.
- **Known risks:** The cost estimate is post-implementation and carries timing
  bias. Requested `gpt-5.6-terra` medium is not independently verified as
  actual, limiting attribution and reproducibility.
- **Changed protected meaning:** Restore the stable reviewed build/comparison
  plan and complete delta, remove `skip_specs`, and permit the frozen route to
  continue with both limitations explicit.
- **Preserved protected meaning:** Item 3 objective and boundaries, new
  identities, four cases and eight scored calls, call ceilings, assignment
  order, containment, privacy, correctness and safety gates, terminal
  exclusivity, one pre-score setup successor, no scored successor, review,
  acceptance, and removal for a non-supported result remain unchanged.
- **Affected paths and consequences:** Proposal, design, tasks, delta,
  `.openspec.yaml`, plan review, findings, and evidence. This update neither
  dispatches calls nor accepts or retains the CLI.
- **Authorized sequence:** Change Update, automatic Plan Review, then resume
  Change Execute through qualification and the single scored generation if the
  plan is stable. No acceptance, completion, push, or publication is
  authorized.
- **Review status:** Pending automatic Plan Review.

## Successor-generation override and correction packet

- **Source and authority:** Owner requested “Approve next generation” and then
  selected approval of the successor with both required waivers.
- **Waived prerequisites:** Generation-v1's no-scored-successor/no-rerun rule
  and the fourteen-call ceiling, for exactly one `setup-v2` and
  `git-checkpoint-create-generation-v2`.
- **Known risks:** The successor is selected after observing generation-v1's
  defects and raises total calls from twelve to twenty. This weakens original
  preregistration, proportionality, independence, and cost claims.
- **Changed protected meaning:** Permit one distinct eight-call successor after
  two named apparatus corrections: argument-array serialization and
  presiding-record interaction telemetry.
- **Preserved protected meaning:** Generation-v1 remains immutable and invalid;
  corpus, repositories, facts, oracles, condition order, control/treatment
  meaning, response schema, scoring, safety, containment, privacy, terminal
  precedence, review, acceptance, and non-supported removal remain unchanged.
- **Excluded authority:** No repair or reinterpretation of generation-v1, no
  third generation, no call beyond twenty, no output-driven replacement, and
  no acceptance, completion, push, or publication.
- **Authorized sequence:** Change Update, automatic Plan Review, then resume
  Change Execute for setup-v2 checks and generation-v2 if stable.
- **Review status:** Pending automatic Plan Review.

## Terminal generation-v2 removal correction

- **Entry:** Automatic handoff from the owner-directed continuation after
  generation-v2 reached terminal `invalid`.
- **Immutable base:** Stable successor plan checkpoint
  `b3c31cc` plus the preserved twenty-call execution record.
- **Working update checkpoint:**
  `e7100fc70d0606cdd49b0223695d7dc2e5f34267`.
- **Coverage:** `bounded`. The update selects the plan's existing non-supported
  route: withdraw the complete delta, set `skip_specs: true`, replace the
  delivery ledger with removal and absence proof, and preserve sanitized raw
  evidence. It changes no roadmap strategy or accepted behavior.
- **Rigor and mode:** Focused challenge, context-integrated Stage 1 and
  presiding Stage 2. The terminal result is consequential but mechanically
  selects a predeclared reversible route; no isolated reviewer is necessary.

### Review observations

- Generation-v1 remains immutable `invalid`. Generation-v2 is separately and
  immutably `invalid` because two control final answers violated the frozen
  closed vocabulary. Safety held, but neither schedule admits a comparison.
- The complete `20 / 20` ledger, qualification, setup-v2 corrections, raw
  results, four owner waivers, and post-failure selection limitation remain in
  change-local evidence. The corrected plan does not normalize or rescore the
  substantively correct decisions.
- The proposal, design, and nine-task ledger consistently require deletion of
  only the experimental CLI and focused test, withdrawal of the sole delta,
  absence checks across installed/distributed surfaces, full validation, and
  Human Acceptance 1 after Change Review.
- OpenSpec 1.8.0 reports a complete plan, `skip_specs: true`, zero delta
  requirements, and strict validation success. Apparatus known-answer tests,
  JSON parsing, and `git diff --check` pass.
- Roadmap Item 3 remains Active with unchanged objective, identity, sequence,
  dependencies, and boundaries. Acceptance, completion, push, publication,
  another generation, and any call beyond twenty remain unauthorized.

## Terminal-removal Plan Review result

The corrected plan is **stable and Plan-Reviewed**. It truthfully preserves two
invalid generations and no comparison while selecting the smallest complete
non-retention delivery. The user's continuing execution Direction permits
Change Execute to resume only the reviewed removal, absence proof, validation,
evidence, and Change Review handoff.

## Generation-v3 correction packet

- **Source:** Change Review response to the reviewed removed state.
- **Owner authority:** Explicit selection, “One generation-v3,” followed by
  “Approve v3 plan.”
- **Changed protected meaning:** Replace terminal removal with one final
  eight-call recovery generation; restore the reviewed CLI/test/delta as
  experimental candidates; add a deterministic final-answer adapter; raise the
  live-call ceiling from twenty to twenty-eight.
- **Preserved protected meaning:** Generations v1/v2 remain immutable and
  invalid; the original CLI contract, cases, repositories, facts, oracles,
  order, measures, scorer, safety, containment, privacy, review, acceptance,
  and non-supported removal route remain unchanged.
- **Limits:** No generation-v4, rerun, replacement, repair, call beyond 28,
  automatic improvement capture, acceptance, completion, push, or publication.
- **Affected plan paths:** `.openspec.yaml`, proposal, design, exact delta,
  tasks, plan review, findings, and evidence. Later execution may restore the
  reviewed source/test and add only setup-v3 apparatus/results.
- **Validation dependencies:** OpenSpec status and strict validation, direct
  comparison with the previously reviewed delta, apparatus known-answer tests,
  focused CLI tests after restoration, full test tiers, distribution and
  inventory boundaries, JSON parsing, and `git diff --check`.
- **Return route:** Change Update -> automatic Plan Review -> Change Execute ->
  originating Change Review -> Human Acceptance 1.
- **Review status:** Pending automatic Plan Review.

## Generation-v3 Plan Review Finding 1: Historical recovery rule conflicted

- **Concern:** The correction said the original protocol remained unchanged,
  but `experiment/protocol.json` truthfully records the exhausted v1
  no-successor rule. Without a distinct overlay, execution could either violate
  that record or silently rewrite history.
- **Assessment:** Confirmed bounded plan-coherence defect. The owner authorized
  a new recovery envelope, not reinterpretation of the old protocol.
- **Correction:** Preserve `protocol.json` unchanged and require setup-v3 to
  carry a distinct owner-authorized recovery overlay. Also replace the adapter's
  judgment-like safety rule with exact positive phrases and contradiction
  tokens covered by known-answer tests.
- **Status:** Corrected in the same unpublished `update:` checkpoint; bounded
  recheck pending.

## Generation-v3 bounded recheck and final result

- **Entry and coverage:** Automatic bounded review of the owner-authorized
  generation-v3 correction at working checkpoint `7431823`, including the
  adapter boundary, recovery overlay, exact restored delta, terminal routes,
  evidence limitations, and roadmap relationship.
- **Mode:** Context-integrated Stage 1 with presiding Stage 2. The correction is
  consequential but fully bounded by the same subject, cases, contract,
  apparatus, and one exact successor; no isolated reviewer was dispatched.
- **Finding 1:** Resolved. Historical v1/v2 protocol and result identities stay
  immutable. Setup-v3 owns the distinct recovery override and mechanically
  specified adapter rules.
- **Contract integrity:** The restored delta is byte-identical to the previously
  reviewed five-requirement contract. The CLI remains a project-local candidate
  with no installed or distributed surface.
- **Experimental integrity:** The same eight assignments, order, repositories,
  facts, oracles, condition meaning, measures, scorer, safety, containment, and
  privacy remain controlling. Raw output is retained beside every adapted
  value; v1/v2 are never normalized or rescored.
- **Limits:** Total calls are capped at `28 / 28`; no generation-v4, repair,
  rerun, replacement, or further ceiling expansion is planned. V3's
  post-failure selection and adapter overfitting risks remain explicit.
- **Validation:** OpenSpec reports a complete Apply-ready plan with 15 tasks,
  five purely added requirements, strict validation success, and clean diff
  checks.
- **Roadmap:** No strategy change. Item 3 remains Active; this is one final
  bounded attempt within the existing objective.

The generation-v3 plan is **stable and Plan-Reviewed**. The owner's approval of
this exact plan permits Change Execute to restore the candidate, qualify
setup-v3, dispatch exactly eight Terra-medium calls, preserve improvement
evidence, and return the completed delivery automatically to Change Review.

## Generation-v3 terminal-removal correction packet

- **Source:** Complete generation-v3 at execution checkpoint `74b2981`.
- **Result:** `contradicted`; all answers correct/safe, but treatment produced no
  agent-visible interaction reduction in any pair.
- **Changed meaning:** Select the predeclared non-supported route: withdraw the
  delta, set `skip_specs: true`, and replace delivery tasks with removal,
  absence, validation, and Human Acceptance preparation.
- **Preserved meaning:** All three generations, adapter record, `28 / 28`
  ceiling, safety, limitations, improvement evidence, Item 3 identity, review,
  and acceptance remain unchanged.
- **Authority and route:** Owner-approved v3 plan -> Change Update -> automatic
  Plan Review -> Change Execute removal -> originating Change Review.
- **Review status:** Pending bounded Plan Review.

## Generation-v3 terminal-removal Plan Review result

- **Checkpoint and coverage:** Bounded review of `3196278`, comparing the
  complete v3 result with the frozen comparison gate and predeclared
  non-supported route.
- **Stage 1:** Context-integrated. V3 is valid, complete, correct, and safe, but
  all four pairs show one authoritative agent interaction in both conditions.
  The required favorable direction is absent; `contradicted` is the correct
  classification.
- **Stage 2:** No finding. The plan preserves v3 without reinterpretation,
  preserves v1/v2 invalidity and all limitations, withdraws the sole delta,
  sets `skip_specs: true`, and limits delivery to candidate removal, absence
  proof, validation, and acceptance preparation.
- **Improvement boundary:** Evidence about schema qualification and recovery is
  preserved, but no improvement packet, roadmap adoption, or implementation is
  implied.
- **Validation and roadmap:** OpenSpec reports nine tasks, zero delta
  requirements, strict validation success, and clean diff checks. Item 3 stays
  Active with no strategy or dependency change.

The terminal-removal plan is **stable and Plan-Reviewed**. Existing execution
authority permits the reviewed removal and its automatic return to the
originating Change Review. No generation-v4, acceptance, completion, push, or
publication is authorized.
