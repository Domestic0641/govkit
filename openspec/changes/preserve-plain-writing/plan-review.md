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
