# Findings

Material input observed during execution, with disposition. This record holds
no plan change and grants no authority.

## EXEC-FINDING-001: Plan Review record names a different consolidated successor than the branch tip

- **Source:** Direct Git inspection at execution entry.
- **Observation:** `plan-review.md` records the consolidated successor work
  commit as `ffec5f9961dc91c07472ae92d8ab9f6b7aa8d0d9` (tree
  `cbbdab8748faa7f1d589bf645ef780ba5da912e3`) and says the record finalizes
  into that successor. The actual branch tip is
  `1cbc3ccc3f8df11edb6c3c76f364e9058e7f3197` (tree
  `c97ddfac953b614aad4f63cec8905a2bfefe010d`). Both commits are children of the
  externally reviewed `31ccdbc2ca3d8a0f2ca46d1250569b4fffadf795`, and their
  trees differ only in `plan-review.md`: `1cbc3ccc…` contains the final record
  sections (evidence preview "Ready", bounded re-review, stability decision)
  that the `ffec5f99…` draft lacked. `ffec5f99…` has no ref and is not on
  `origin`.
- **Assessment:** This is a stale hash in a review record, not a plan-meaning
  defect. Every planning artifact is identical between the two commits, and
  `1cbc3ccc…` preserves the externally reviewed `31ccdbc2…` unamended as
  required. Execution used `1cbc3ccc…` as the trusted plan base. An external
  reviewer cannot inspect `ffec5f99…` because it is unpublished.
- **Disposition:** No execution correction. Record correction belongs to Change
  Review's record authority; reported in the Change Review Preflight packet and
  the execution handoff so the review can reconcile or amend the record into
  the safe working commit.
- **Authority boundary:** Execution did not edit `plan-review.md`.

## Change Review Stage 2 disposition

External Change Review Stage 1 was composed by the owner through Operations'
external-advisory procedure. The presiding review verified the packet's bound
facts locally and dispositioned each item below. These records change no
delivery, plan, roadmap, task, or acceptance meaning.

### CR-S1-001: distribution-boundary delta weakens the fail-closed scenario

- **Source:** Owner-operated external Change Review Stage 1 at `0fe6e92…`;
  reconfirmed locally against the delta and the accepted requirement.
- **Verified claim:** the accepted `distribution-boundary` scenario
  `Pi plugin is absent or incompatible` ends with "governed review fails closed
  with the supported explicit installation/update instruction and the updater
  performs no user-scoped package effect". The delta's `MODIFIED` replacement
  says "governed review fails closed **or** recommends explicit installation
  ...", while the delta requirement text itself says Pi review retains a
  "fail-closed interface".
- **Consequence:** archiving the delta as written would replace the accepted
  fail-closed consequence with an outcome that a recommendation alone could
  satisfy. No runtime defect accompanies it: `assertCompatibleProject` still
  rejects a mismatched compatibility generation, and absent extension state
  creates no governed Pi tool.
- **Disposition:** Accept — blocking now. **Response class:** plan correction.
  **Route:** Change Update -> Plan Review -> Change Execute -> this Change
  Review.
- **Smallest correction:** rewrite only the scenario result so both required
  facts stand, for example "governed review fails closed and provides the
  supported explicit user-run installation or update instruction; the updater
  performs no user-scoped package effect". No code, test, design, capability,
  or architecture change is required.

### EXEC-FINDING-001 confirmed: plan-review record names a superseded successor

- **Disposition:** Accept — record correction; no delivery-behavior defect.
- **Verified claim:** `plan-review.md` names
  `ffec5f9961dc91c07472ae92d8ab9f6b7aa8d0d9` as the consolidated successor
  while the reviewed plan base and branch tip is
  `1cbc3ccc3f8df11edb6c3c76f364e9058e7f3197`. Both are children of
  `31ccdbc2…`; their trees differ only in `plan-review.md`, so `1cbc3ccc…` is
  the finalized form of the `ffec5f99…` work commit. `ffec5f99…` has no ref and
  is not on `origin`, so it is not externally resolvable.
- **Route:** include the `plan-review.md` record correction in the Change
  Update correction packet; Update may edit lifecycle-appropriate
  `plan-review.md`.

### CR-RECORD-001: Change Review Preflight recorded the superseded delivery draft

- **Disposition:** Accept — local correction under Change Review's record
  authority, completed in `evidence.md`.
- **Verified claim:** the delivery tip is
  `0fe6e92def761df671a4da9398a1e3b17fc53dec` (tree
  `3a304565dc7eca88491bb5f8088d361ee68ba665`, parent `1cbc3ccc…`), and `origin`
  resolves the branch to `0fe6e92…`. `20b476d3a099d73ed54be65920618fe4183ae420`
  was this run's pre-amend draft, whose only difference from the tip is the
  added Change Review Preflight section in `evidence.md`.

### CR-S1-NB-001: stale Stage 1 model list in a revised documentation file

- **Disposition:** Defer — no change to this change. **Response class:** no
  change (nonblocking).
- `.openspec-kit/docs/openspec-integration.md` still says Pi Stage 1 accepts
  only "Luna/Terra/Sol", while the canonical profile standard supports Luna,
  Terra, Sol, and Astra in sixteen model/reasoning combinations. The text is
  pre-existing at the reviewed plan base and lies outside this change's
  Pi-compatibility guidance scope. A one-line correction belongs to a separate
  documentation route and must not expand this change.

## Plan Review Stage 2 disposition (corrected plan)

- **Entry:** Automatic return from owner-approved Change Update after Change
  Review Stage 2 accepted `CR-S1-001` and `EXEC-FINDING-001`. The owner
  confirmed the two-item correction packet before the mutation.
- **Review baseline:** the stable complete plan at `1cbc3ccc…` and the
  completed delivery at `0fe6e92…`.
- **Working plan checkpoint:** `c805320e8727871e8d8a5ea5d3c3b60777089f6a`
  (parent `a9b790ba…`), tree `db6fb53733b36b1faa685347cbefa580d0c3252a`.
- **Coverage and rigor:** Bounded; Verification rigor.
- **Stage 1 mode:** Context-integrated in the presiding context. The correction
  is human-confirmed and bounded, and human entry stays context-integrated; no
  isolated reviewer was dispatched.
- **Implemented finding labels:** `CR-S1-001`, `EXEC-FINDING-001`.
- **Changed surfaces:** the `distribution-boundary` scenario
  `Pi plugin is absent or incompatible` now requires governed review to fail
  closed and to provide the explicit user-run installation or update
  instruction; `plan-review.md` now names `1cbc3ccc…` as the consolidated
  successor.
- **Invalidated and preserved claims:** no plan meaning changed. The accepted
  requirement owners, the compatibility-generation/`installSpec` model, the
  runtime fail-closed equality guard, every user-global non-mutation rule, the
  standalone roadmap relationship, Automated Evidence 1–4, and Human
  Acceptance 1 are preserved.
- **Archive applicability (re-run):** `distribution-boundary` now preserves the
  accepted fail-closed consequence; `openspec-runtime-integration` and
  `release-readiness` remain applicable. Strict validation agrees.
- **`skip_specs`:** unchanged — no marker, because behavior changes and
  schema-reported deltas exist.
- **Validation:** OpenSpec `1.8.0`; `status --change … --json` reports
  `isPlanningComplete: true`; `instructions apply --json` reports `25/25`
  complete; `show --deltas-only` reports four delta operations;
  `validate --strict` and `git diff --check` pass.
- **Stability decision:** the corrected plan is stable and Apply-ready.
  `CR-S1-001` and `EXEC-FINDING-001` are resolved and no new defect was
  introduced. Stability grants no execution authority; Change Execute
  remediation proceeds only under the owner-approved sequence.
- **Evidence and acceptance preview:** Automated Evidence 1–4 remain ready;
  Human Acceptance 1 remains pending. No acceptance is inferred.
- **Limitations:** Pi was not launched; runtime conclusions remain source- and
  specification-based.
