# Plan review: preserve plain writing

## Initiation handoff

- **Run:** `preserve-plain-writing-initiate-2026-09-22`; Change Initiate in the
  fresh Paseo destination session, followed automatically by Plan Review.
- **Repository:** `/home/ubuntu/Dev/openspec-governance-kit`.
- **Worktree:** `/home/ubuntu/.paseo/worktrees/2zzjpg1o/preserve-plain-writing`.
- **Workspace / branch:** `wks_03fd6c243b979091` /
  `change/preserve-plain-writing`.
- **Immutable base and initial tip:**
  `8eb40ea15207e279939f25bf54f3b5a59c457d09`.
- **Review baseline:** No prior reviewed plan exists for this target.
- **Authority:** The exact explanation, confirmation source, planning-only
  boundary, and authorized sequence are preserved in
  [the proposal](proposal.md#confirmed-scope-and-authority) and incorporated
  into this scope packet by reference. No unresolved owner planning decision.
- **Checkpoint:** Create `initiate: plan preserve plain writing` with only the
  seven files listed below. Its Git tree is the frozen first-plan input; the
  review entry records the resulting commit and tree.
- **Publication:** Root policy is `balanced`; the owner explicitly excludes
  publication for this run. No remote write is authorized or performed.

### Exact changed paths and evidence dependencies

All changed files are under `openspec/changes/preserve-plain-writing/`:
`.openspec.yaml`, `proposal.md`, `design.md`, `tasks.md`,
`specs/governed-work/spec.md`, `specs/same-context-rewrite/spec.md`, and
`plan-review.md`. These are first-plan artifacts and the owning review record;
no delivery task has been executed.

Evidence depends on the accepted `governed-work` and `same-context-rewrite`
specifications; the kernel template and root managed copy; Governance,
Documentation, and the rewrite skill; the exact historical sources identified
in the design; and the active roadmap's completed writing items and unchanged
CLI sequence. Admission also depends on the checked OpenSpec runtime and exact
Git placement. No other active change existed at bootstrap, the initial tree
was clean, and all current dirt belongs to this run. No overlapping source or
evidence change was observed.

The direct effects are the plain-writing duty for brief and substantial prose,
source comparison, and justified retention after an actual attempt. No runtime,
permission, metadata, lifecycle-review, deployment, or roadmap effect is planned.
Existing safeguards and the formal substantial-rewrite trigger remain intact.
Historical evidence informs the examples; it does not prove the new behavior,
universal compliance, or the unidentified Astra rewrite's cause.

## Producer rewrite reconciliation

The same-context operation covered these actual planning targets before freeze:

- **Proposal:** Why, What Changes, Impact, authority explanation, and Evidence
  and Acceptance Plan; reader: the owner deciding the bounded plan. The opening
  was simplified to “Tell agents to write plainly in the kernel and keep clear
  owner-approved wording when a rewrite would not improve it.” The remaining
  passages were attempted and substantially retained to preserve exact scope,
  permission, evidence limits, and required labels. Owner quotations were not
  rewritten.
- **Design:** Context, goals, decisions, historical examples, Documentation
  Plan, risks, and migration; readers: owner, implementer, and reviewer. The
  objective became “The objective is to write clearly and keep that clarity
  during rewrites.” The implementation comparison and delta explanation were
  simplified; source identities, authority distinctions, and verification
  conditions were substantially retained for precision.
- **Both deltas:** Changed normative paragraphs and new scenarios; readers:
  implementer and reviewer. The attempt wording was shortened to “It SHALL
  attempt to rewrite every passage, compare the candidate with its source”.
  The general communication additions were substantially retained to distinguish
  ordinary writing from the formal operation and preserve the fidelity boundary.
  All accepted scenario text was retained for exact applicability comparison.
- **Tasks:** All nine delivery descriptions; reader: implementing agent. The
  final task now says “Prepare the three source/result pairs for Human
  Acceptance 1”. Other descriptions were attempted and substantially retained
  to keep each delivery unit, required check, and evidence destination exact.
- **This handoff:** Initiation facts, dependency explanation, and readiness
  result; reader: presiding reviewer. The explanation was shortened to the
  changed files, direct effects, checks, and limits. Required identifiers and
  checkpoint facts were retained for exact transfer.

The rewritten text is in the named artifacts; this separate reconciliation
accounts for their material passages. No unresolved meaning was found. The
operation does not establish plan stability or delivery success.

## Complete-plan readiness result — Initiate

**Result: ready.** OpenSpec 1.8.0 Status reports `isPlanningComplete: true`,
repo-local action context, and proposal, design, specs, and tasks complete.
Apply Instructions reports nine tracked tasks, all incomplete. Each is delivery
work or evidence preparation; none requests review, acceptance, or completion.

The actual proposal contains one Evidence and Acceptance Plan with sequential
`Automated Evidence 1`, `Automated Evidence 2`, and `Human Acceptance 1` claims.
The actual design contains one Documentation Plan. Its four instruction
surfaces, conditional Documentation clarification, examples, and proof all map
to the task ledger. The three examples and limits are concrete enough for
execution without a new consequential choice.

`openspec show preserve-plain-writing --json --deltas-only` reports two
`MODIFIED` requirements. Direct comparison against accepted source confirms:

- `governed-work` / `Substantial communication uses the simplest faithful
  expression`: all seven accepted scenarios retained unchanged; two added.
- `same-context-rewrite` / `Same-context rewrite performs a bounded
  transformation`: all five accepted scenarios retained unchanged; two added.

No requirement or scenario is silently retired. The first delta extends the
plain-writing duty and kernel reminder; the second clarifies the attempted
rewrite and retention result. Unmodified parent-ownership and formal-trigger
requirements remain compatible. `skip_specs` is absent because these are
behavior changes, not just editorial restoration.

Validation before checkpoint:

- Paseo `--verify-session`: `ready-for-scaffold` at the bound base.
- Bootstrap and ordinary OpenSpec preflight: exact 1.8.0, healthy, correct
  schema, root, and registered non-primary change worktree.
- `openspec validate preserve-plain-writing --strict --json`: valid, no issues.
- Direct delta comparison: complete accepted scenario sets retained.
- Focused inspection of every planning file's relative links and anchors:
  all resolve.
- `node --test tests/documentation-target-review.test.mjs tests/distribution-boundary.test.mjs`:
  three checks passed; these prove structure only.
- `git diff --check`: passed.

No new test code or apparatus was introduced. Future delivery still needs the
planned checks, actual examples, independent Change Review, and the owner's
Human Acceptance decision. The complete plan now hands off automatically to
Plan Review Preflight; Initiate does not declare it stable.

## Plan Review Preflight

- **Entry:** Automatic from Change Initiate, 2026-09-22.
- **Reviewed commit:** `ca040a959df8aa5f8989ca98af6c414d6b26efed`.
- **Reviewed tree:** `4e8914257333b82f88740f458fcfbd3e331e98c4`.
- **Placement:** Ordinary preflight independently passed exact OpenSpec 1.8.0,
  healthy root, canonical branch, and registered non-primary worktree; clean
  input. The immutable base and seven changed paths match the handoff.
- **Complete-plan readiness:** Independently `ready`. Status resolves the same
  four artifact types and reports planning complete. Apply reports the nine
  delivery-only tasks above, all unfinished. The proposal and design contain
  their single correctly placed required sections and stable evidence labels.
  The parsed delta operations agree with the accepted owners: all seven and
  five original scenarios remain, respectively, with two new scenarios each.
  Strict validation passes. No missing task, scenario, or obligation was found.

Coverage is **new**: this target has no prior reviewed plan. Rigor is
**Verification**, with context-integrated Stage 1 under the automatic Plan
Review rule. Factor evidence:

- Scope: one plain-writing and retention correction; each affected owner and
  consumer is named.
- Risk: wording could obscure or drop meaning; source comparison and the
  existing protected-meaning route address that risk without new permissions.
- Complexity: existing instructions, synchronized kernel copies, and three
  example pairs; no runtime, apparatus, or new workflow.
- Uncertainty: future compliance and model causality are unknown and excluded
  from the claims. The response reconstruction is explicitly labeled.
- Reversibility: ordinary source-text restoration; no external or data effect.
- Invalidated claims: no prior review of this target and no historical evidence
  relabeled. Delivery proof remains prospective.
- Alternatives: reminder-only and Governance-only edits leave the explicit
  skill-retention gap open; more machinery has no demonstrated value.
- Direct provability: inspect the rule relationships and three concrete pairs;
  leave owner comprehension to Human Acceptance.

No isolated reviewer or reviewer configuration is needed at this rigor.

## Stage 1 result

No material finding. The proposed outcome addresses both initial wording and
preservation during rewrites. The skill clarification is necessary because
its current retention reasons are narrower than the confirmed outcome. The
kernel copy has a real distribution role; it is not duplicate rule ownership.
Documentation remains a consumer of the communication and rewrite method.

The Documentation Plan names the required readers, owners, local changes,
conditional retention clarification, and checks. Separately, the actual
proposal, design, deltas, and tasks explain the practical result, exact source
examples, limits, and planning-only authority. The source comparison does not
replace an actual attempt, and retention does not waive meaning safeguards.

Historical reconstruction is usable for this bounded writing check but cannot
prove the old approval-routing defect was fixed. The design preserves that
limit and the external-advisory change's waived acceptance. The accepted
clear-wording source is distinguished from owner-authored text. The active
roadmap remains unchanged; this change claims no roadmap lifecycle effect.

## Stage 2 disposition and acceptance preview

**Result: stable plan.** No correction, new owner planning decision, or change
to the confirmed scope is needed. The producer's rewrite reconciliation is
separate from this review and does not itself establish the result.

- **Automated Evidence 1:** Feasible and proportionate for delta validity,
  links, and formatting. Its explicitly identified direct inspections and
  limitations prevent treating a structural pass as comprehension proof.
- **Automated Evidence 2:** Feasible for kernel equality and payload boundaries
  using existing checks; no test apparatus or group change is justified.
- **Human Acceptance 1:** After delivery and independent Change Review, the
  owner reads the three source/result pairs and decides whether they are clear
  and faithful. It remains pending and is not inferred from planning review.

The next eligible action is owner-authorized `osgk-change-execute` for this
plan. No implementation or publication authority exists in this session.

The review-record and owner-facing conclusion received a same-context rewrite
attempt for the owner and next implementing agent. The result leads with the
stable plan and pending execution authority; exact evidence labels, limits,
and checkpoint identities were substantially retained for precision. No
ambiguity was introduced.

### Checkpoint disposition

The reviewed commit above is now a substantive review reliance boundary. Keep
it immutable under Governance's checkpoint-preservation rule and Operations'
relied-upon-checkpoint rule. Record this review in one linked successor with
the `initiate:` prefix. This avoids amendment across that boundary; it is not
a separate manual `review:` run. The successor changes only this record, so
the five substantive planning artifacts and schema metadata retain their exact
reviewed content. No publication or history replacement is performed.

Strict validation was repeated at review entry and passed. The earlier three
focused structural checks and link results remain applicable because review
changed no dependency they inspect. Final record checks cover formatting and
the exact record-only diff; no delivery result or task completion is claimed.
