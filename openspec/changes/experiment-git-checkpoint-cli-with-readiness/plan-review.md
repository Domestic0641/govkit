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
