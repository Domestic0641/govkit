# Execution plan-input assessment

## B1 — practice archive excludes the prepared roadmap edit

Source: active Change Execute source inspection, not an independent delivery
review. Entry: Execute’s required Plan Review Stage 2 plan-input route. Baseline:
stable plan at `3aaf421619c0784785f43af1b5723fc2da19cf07`; six tasks delivered,
4.1 open. Preflight: fresh OpenSpec 1.14.1 compatibility/Doctor/Status checks
passed; planning complete, strict validation passed. The existing practice
archive against `origin/main` passed but does not exercise this claim.
Coverage: bounded to design D3’s rehearsal assumption; context-integrated direct
Stage 2 assessment, no isolated Stage 1, reviewer or new agent dispatched.

### Verified failure and impact

`.openspec-kit/bin/openspec-archive-rehearsal.mjs` builds its quarantined index
with `read-tree HEAD`, overlays archived specs and removes retired active-change
paths. It never overlays a working-tree roadmap file. D3 prepares the status
edit before rehearsal and creates completion C later. The edit therefore cannot
enter that rehearsal tree or trigger the required roadmap-conflict fallback.
A passing existing rehearsal cannot establish the changed proof obligation.

Affected: design D3 preparation/rehearsal, task 2.1’s delivered instructions,
task 4.1 verification, the completion and governed-work status-conflict/tree
claims. Placement projection, two-value vocabulary and acceptance setup results
are preserved. Human Acceptance remains pending. No roadmap strategy, Windows,
paid service, source-repository publication or acceptance changes are required.

### Stage 2 disposition

Recommendation: accept as **blocking now**; response **plan correction**.
Disposition: **accepted** under the owner’s “approve.” response to the bounded
helper correction and Change Update → Plan Review request. Do not represent delivery as complete or start Change Review of
completed delivery. No further safe ledger work remains; only 4.1 is open.

The smallest credible correction is to extend the existing practice-archive
helper to include the one explicitly selected prepared roadmap file in its
quarantined prospective tree. Add focused coverage in
`tests/openspec-archive-rehearsal.test.mjs` proving that a prepared status edit
participates and that its conflict is reported while unrelated working-tree
files remain excluded. Preserve temporary-copy isolation, exact runtime,
strict spec validation, non-roadmap conflict stops and unchanged real archive
ownership. Do not introduce a helper, generalized dirty-tree overlay or an
early completion checkpoint.

Why not the smaller prose-only alternative: deleting the rehearsal claim or
postponing conflict detection would weaken approved D3 safety. Why not commit
first: that changes the accepted A/C sequence and leaves a relied-on pre-archive
checkpoint to manage. The bounded helper extension preserves the outcome with
less procedural change. Exact input spelling and implementation belong to the
corrected plan, not unreviewed Execute work.

Requested scope: Change Update may revise proposal/design/tasks and the
Documentation/Evidence plans to name the existing helper and its focused test,
then return to stable Plan Review. Preserve D1–D5 behavior, all safeguards,
no `roadmaps/**` delivery edits, both Human Acceptance obligations and their
owner decisions. Delta changes are needed only if the corrected mechanism
alters their accepted meaning; otherwise retain and verify compatibility.
After stable review, execution may resume only under qualified execution
authority for that corrected meaning.

### Checkpoint decision and rewrite

No working commit exists for this Execute run. Incoming Review-owned content
is this B1 assessment only, derived from Execute’s named source inspection.
Same agent/worktree; all dirt matches the approved delivery and review-record
paths. Select one initial `execute: checkpoint partial roadmap transition
delivery` commit with exact paths, including this record. Preserve the reviewed
plan base. This checkpoint is partial, not stable delivery or acceptance.

Same-context rewrite: for the owner deciding the scope extension, compared the
failure explanation, alternatives and request with D3 and helper source.
Replaced abstract proof language with the actual index/roadmap omission,
separated recommendation from permission, and preserved affected claims,
limits and the Update → Plan Review route. No changed meaning was applied.

## B1 approved correction packet — Update receipt

Owner source: “approve.” following the request to include the one prepared
roadmap file and add focused regression coverage, with acceptance requirements
unchanged. This authorizes the plan correction and return to Plan Review, not
implementation before that review or inferred acceptance.

Existing planning targets: proposal Impact/Automated Evidence 2; design D3,
Documentation Plan and risks; tasks new 2.3 and affected 4.1. Preserve all delta
requirements/scenarios unchanged: the mechanism now supports their already
approved behavior rather than changing it. `skip_specs` remains unset/false
because D1–D5 still change accepted behavior. No strategy or Windows effects.
Incoming Review-owned content is this accepted disposition/packet; provenance
is the owner’s response in the producing session. Same-context Update includes
it with the named planning paths and correction evidence. No unrelated dirt or
ambiguous ownership was found.
