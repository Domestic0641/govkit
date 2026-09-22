# Plan review: preserve reviewed checkpoints

## Initial review result (superseded by the correction and recheck below)

The first plan is complete, but it is **not ready for implementation**. One blocking omission remains: Change Update contains the same
conflicting amendment instructions, yet the plan does not include its accepted
requirement or explicitly assign its workflow correction. Fixing only Operations,
Plan Review, and Change Review would leave another source of the defect intact.

The owner requested workspace restoration and Plan Review. This record does not
authorize a plan correction, implementation, publication, or acceptance.

## Restored workspace and review baseline

- **Date:** 2026-09-22
- **Entry:** human; exact request: “restore the workspace and do plan review form there”
- **Mode:** change-driven; standalone, with no roadmap adoption
- **Branch:** `change/reconcile-checkpoint-amendment-rules`
- **Plan checkpoint:** `bb5b21ef092d482fe70250aed8dc52c1723d76f6`
- **Original base:** `5957bad92b8775f37af82fbe6af96d462e12d104`
- **Canonical comparison:** remote `main` at `fac0f262f524b57512f8dbf33f4474d9386ccf04`
- **Prior independent plan review:** none found in the change
- **Workspace:** Paseo `change/reconcile-checkpoint-amendment-rules`, ID `wks_6e8f9f26f1d1a4b5`
- **Placement:** one registered non-primary worktree on the exact branch and plan checkpoint; clean before review

One public Paseo `workspace create` call restored the existing branch using
`--isolation worktree --mode checkout-branch`. Paseo inventory, NUL-delimited Git
worktree inventory, and ordinary OpenSpec preflight agreed on the destination.
No replacement agent was launched. Existing-scaffold Plan Review used generic
Git placement; it did not repeat the new-Change-Initiate session gate.

The historical adoption record and full first plan survive on this branch.
All 23 delivery tasks remain unchecked. Restoration did not replay adoption,
recreate the plan, merge main, or amend its checkpoint. The later archived Paseo
provisioning-bypass change explicitly excluded cleanup of this partial state.
The active proposal still present on main is not evidence that no adoption
attempt occurred. Its final disposition belongs with the resumed owning change,
not this review-only record.

## Preflight and complete-plan readiness

OpenSpec `1.8.0` preflight passed with a healthy Doctor result, exact placement,
package `spec-driven` schema/templates, and repo-local action context. Status
reported `isPlanningComplete: true`. The reported files were inspected directly:
`proposal.md`, `design.md`, `tasks.md`, and both nested specification deltas.
Apply Instructions reported 23 total tasks, zero complete, and state `ready`;
this is artifact readiness, not permission to execute.

The proposal has one Evidence and Acceptance Plan with Automated Evidence 1–5
and Human Acceptance 1. The design has one Documentation Plan. All tracked tasks
are delivery or evidence-preparation work; none requests acceptance or performs
completion. No `skip_specs` marker claims a behavior-preserving change.

Show reported two `MODIFIED` operations. Direct full-requirement comparisons
found:

- `governed-review`, “One governed workflow run finalizes one durable commit”:
  all 16 accepted scenarios retained, one later-successor scenario added;
- `plan-review`, “Plan Review owns every complete-plan mutation gate”:
  all 14 accepted scenarios retained, one reviewed-successor scenario added.

No repeated scenario titles or silently omitted scenarios occur in those
blocks. Changes to existing cases consistently distinguish reliance from mere
narration and keep other amendment-safety checks. Both accepted owner files
are byte-identical at the plan checkpoint and current canonical comparison.
Strict validation passed. The parsed deltas are applicable to their named
owners; that does not prove the proposed owner inventory is complete. Stage 1
found the additional affected owner described below.

**Readiness result:** ready for substantive review of a complete plan. Stability
is withheld for the Stage 1 scope omission, not an OpenSpec parsing failure.

## Coverage, rigor, and overlap

Coverage is `new`: no earlier independent plan-review baseline was found.
Stage 1 is context-integrated because entry is human. Rigor is Focused challenge:

- Scope is a bounded correction to checkpoint instructions and specifications.
- Risk is significant to review identity, but there is no runtime, data,
  publication-policy, or branch-topology redesign.
- Complexity is agreement among existing owners and their workflow instructions.
- Uncertainty concerns missed consumers and historical evidence, not an unknown
  platform capability or competing architecture.
- Corrections are reversible through ordinary successor commits.
- No prior review result is reused or claimed invalidated; no such result exists.
- A precedence note is smaller but leaves conflicting commands. A ban on all
  amendment changes the established model unnecessarily. Direct reconciliation
  remains the smallest complete outcome.
- Direct specification comparison and worked checkpoint cases can establish
  instruction consistency; they cannot prove universal future agent compliance.

Changes from the original base to current main do not alter the inspected
accepted review/checkpoint contracts or review skills. Operations changed only
workspace-provisioning guidance and terminal-handoff presentation. Those edits
must be preserved during later integration; they do not invalidate this review's
checkpoint-rule comparison.

Concurrent `change/confirm-governed-frame`, observed at
`eab59699fb5ad059569128b85c35409e00949aa8`, changes Operations, both review
skills, and both proposed accepted specification owners. This record-only
review changes a disjoint path and assesses frozen canonical sources, so it
can proceed. Before implementation or integration, recheck that branch and
sequence overlapping edits or reconcile them explicitly. This review grants
no permission to overwrite that work. Other machines or unpublished sessions
were not inspected.

## Review Finding 1: Change Update is missing from the explicit repair

**Source:** context-integrated Stage 1, direct source inspection at the plan
checkpoint and current main. **Severity:** blocking. **Confidence:** high.

The accepted `change-update` requirement “Update interprets input and intended
result” says successive Update mutations and Plan Review records SHALL amend
one unpublished working commit through stability. Its following escape clause
mentions publication, dependency, and other safety failures without explaining
review reliance first. The later requirement “Change Update corrects the same
governed lineage” explicitly requires preserving a reviewed checkpoint. This
is the same competing-instruction pattern the proposed repair removes elsewhere.

The [Change Update skill](../../../.agents/skills/osgk-change-update/SKILL.md)
repeats it in step 7: amend the unpublished plan through stability; otherwise
put all remaining corrections in one consolidated successor. Its checkpoint
section repeats the successor instruction. Following those local commands can
still select the wrong action even after the shared Operations text improves.

The plan's proposal lists only `governed-review` and `plan-review` as modified
capabilities. Its Documentation Plan lists only Operations and the two review
skills for updates. Tasks 1.1 and 1.4 enumerate four accepted owners but omit
`change-update`. Task 3.4's general consumer inspection is useful contrary
evidence: the author intended to catch other contradictions. However, it does
not reconcile the already-visible specification conflict or give that owner a
planned delta and explicit documentation treatment. Deferring this known gap
to implementation would contradict the plan's complete-reconciliation claim.

### Stage 2 disposition and exact correction

**Disposition:** accept. **Response class:** plan correction. This is required
for the existing outcome, not a separate feature or optional assurance.

Recommend one bounded Change Update correction:

1. Add `change-update` to the proposed capability and accepted-owner inventory.
2. Add a complete `MODIFIED` delta for “Update interprets input and intended
   result.” Preserve every unaffected scenario and its existing authority,
   correction-routing, roadmap, and execution-resumption obligations. Make
   amendment conditional on no meaningful reliance and all remaining safety
   predicates; allow each later independently authorized coherent batch to use
   its linked successor. Explicitly compare the separate same-lineage requirement
   and leave its already-correct preservation behavior intact.
3. Add the Change Update skill to the proposal impact and Documentation Plan.
   Replace its local amendment/successor instructions with a short invocation of
   Operations that preserves local timing and stops. Do not duplicate the table.
4. Update the existing task ledger and Automated Evidence 1–2 coverage to include
   this owner and consumer. Preserve stable evidence labels. Repeat direct full
   scenario comparison, strict validation, links, and the affected review.

**Preserved meaning:** the original reliance-first outcome, safe pre-reliance
amendment, coherent batches, current correction limits, independent authority,
no per-finding commits, no new runtime machinery, and no roadmap effect.
Human Acceptance 1 keeps the same decision. Rollback and publication boundaries
are unchanged. This applies the existing rule where it was missed; it needs no new
checkpoint system or general test harness.

**Minimum sufficiency:** leaving Update implicit is smaller but leaves a known
contradiction. Rewriting every lifecycle skill or banning amendment would be
broader than the evidence requires. Add the one affected requirement and its
consumer, retaining direct checks of neighboring already-correct rules.

**Authority:** the current owner request permits review records only. The earlier
adoption record confirms the original outcome but does not establish approval
for this exact expanded specification/documentation correction. Ask once for
Change Update followed by Plan Review. Do not start execution from that approval.

## Remaining assessment and acceptance preview

The design explains the practical defect and includes useful `P0`/`S1`/`S2`
examples. It retains ordinary Git safety checks and distinguishes unsafe unknown
state from a legitimate immutable checkpoint. Existing prose and worked cases
support the narrow design; no independent runtime, registry, classifier, hook,
model policy, broad fixture, or new review stage is justified.

The proposed documentation structure correctly keeps the complete procedure
with Operations and local duties with skills, subject to Finding 1's missing
consumer. The actual proposal and design state the problem, alternatives,
boundaries, risks, and acceptance basis. No additional material readability
finding was identified. Historical session intent was not independently
reconstructed; the packet's causal explanation remains an inference.

Planned evidence is feasible but not yet delivered:

- **Automated Evidence 1:** direct delta/scenario comparison and strict
  validation are appropriate; include Change Update after correction.
- **Automated Evidence 2:** the six checkpoint cases provide proportionate
  semantic coverage; include the added owner/consumer, not merely phrase tests.
- **Automated Evidence 3:** existing inexpensive distribution and documentation
  locator checks are suitable for their structural claims only.
- **Automated Evidence 4:** OpenSpec, links, and diff checks are feasible; they
  do not substitute for full semantic comparison.
- **Automated Evidence 5:** reconstructing the observed reviewed-but-unpublished
  case is appropriate for this normative repair. Record it as reasoning over
  the corrected instructions, not a new observed agent execution.
- **Human Acceptance 1:** after independent delivery review, show safe provisional
  amendment and `P0 -> review -> S1 -> review -> S2`. Ask whether the rule and
  proportional history are understandable. No acceptance is recorded here.

## Validation and record handling

Observed in the restored workspace:

- Ordinary OpenSpec preflight: ready, version `1.8.0`, healthy Doctor and exact
  generic placement; repeated immediately before this record write.
- Status and Apply Instructions: complete planning, 23 unfinished tasks.
- Show `--json --deltas-only`: two `MODIFIED` requirements, directly compared
  with their complete accepted blocks and current-main counterparts.
- `openspec validate reconcile-checkpoint-amendment-rules --strict`: passed.
- `node --test tests/distribution-boundary.test.mjs tests/documentation-target-review.test.mjs`:
  three tests passed. These verify existing structure, not delivered correction.
- Planning Markdown file links resolve. No runtime implementation was exercised.

The record's decision, finding, correction, and handoff passages received a
same-context plain-language rewrite. The correction explanation was simplified;
exact hashes, paths, requirement titles, stable evidence IDs, authority limits,
and uncertainty were retained for traceability. No unresolved meaning was hidden
by the rewrite. This editorial work is not independent review or acceptance.

Checkpoint only this record in a new `review:` commit whose parent is the
preserved plan checkpoint. This is a human record-only review outside an active
mutation run. Do not amend the identity now relied upon by review. Recheck
placement, record links, strict validation, staged scope, and diff formatting
before committing. No push, plan mutation, or implementation is authorized.

**Next route:** owner-approved Change Update for Finding 1, then Plan Review
Preflight. The plan remains unstable until that correction passes review.

## Authorized correction: Review Finding 1

On 2026-09-22 the owner explicitly authorized the four-part correction in
Review Finding 1, followed automatically by Plan Review and a stop before
implementation. Disposition: `Plan only`. The source finding remains accepted;
its earlier permission stop is resolved by this Direction. The owner explicitly
requested the additional delta file, so the generated Update workflow's ordinary
existing-file restriction does not prevent this exact addition. No broader
artifact creation or delivery authority follows.

The corrected proposal adds `change-update` to the capability inventory, impact,
and Automated Evidence 1–2. The design assigns the Change Update skill's step 7
and checkpoint section to consume Operations, keeping local timing, authority,
correction limits, validation, handoff, and stops. Tasks 1.1, 1.4–1.6, 3.3, 3.5,
and 5.1 cover the requirement, preserved neighboring rule, consumer, and proof.
The new complete delta changes only checkpoint behavior within “Update
interprets input and intended result”; all other authority and routing clauses
remain intact. This is the exact missing repair, not a new outcome.

### Update validation and factual return packet

- **Run:** 2026-09-22 / Change Update / Review Finding 1; restored-workspace session.
- **Immutable run base / predecessor:** `0174fa481f30fe21f3028a34b2c20e4e1208b44d`.
- **Earlier reviewed plan:** `bb5b21ef092d482fe70250aed8dc52c1723d76f6`.
- **Initial lineage base:** `5957bad92b8775f37af82fbe6af96d462e12d104`.
- **Branch:** `change/reconcile-checkpoint-amendment-rules`.
- **Workspace:** `/home/ubuntu/.paseo/worktrees/2zzjpg1o/reconcile-checkpoint-amendment-rules`;
  unique registered non-primary worktree, clean at entry, no active Git operation.
- **Exact planning paths:** `proposal.md`, `design.md`, `tasks.md`, and
  `specs/change-update/spec.md`, all relative to this change directory.
- **Record path:** `plan-review.md` in this directory.
- **Checkpoint action:** create one linked `update:` successor containing those
  five paths. Preserve both prior checkpoints; neither is an amendment candidate.
  The successor's exact commit and tree are supplied to automatic Preflight from
  Git after creation. Its parent and scoped tree establish the lineage link.
- **Prefix/message:** `update: include Change Update in checkpoint reconciliation`.
- **Implemented input:** Review Finding 1, all four authorized correction points.
- **Classification:** no `skip_specs` marker before or after; accepted behavior
  changes and three complete `MODIFIED` deltas remain required.

OpenSpec 1.8.0 ordinary preflight passed. Status reports complete planning and
Apply reports 25 delivery tasks, all unchecked. Show reports three `MODIFIED`
requirements. Direct accepted/delta comparison retains all 16 governed-review,
14 plan-review, and 11 change-update scenarios; the deltas contain 17, 15, and
15 scenarios respectively, without duplicate titles. The new delta preserves
10 unaffected scenarios byte-for-byte and changes only the successive-correction
scenario, adding four cases for reviewed unpublished identities, later relied-on
successors, narration, and unresolved safety evidence. The separate same-lineage
requirement stays unchanged. Strict validation, planning link checks, and
`git diff --check` pass.

Automated Evidence 1–2 now explicitly cover the omitted requirement and consumer;
the prior claim of complete consumer coverage requires recheck. Evidence labels,
Automated Evidence 3–5, and Human Acceptance 1 are preserved. The Human Acceptance
text is byte-identical to the original plan; no acceptance has been supplied or
inferred. No dependency, security, permission, external-effect, runtime,
failure/recovery, rollback, roadmap, or correction-limit change is introduced.
No delivery evidence is claimed by these planning checks.

Remote default `main` was freshly observed at
`fac0f262f524b57512f8dbf33f4474d9386ccf04`; its three affected accepted owners
match this branch. Local main remains separate and was not moved.
`change/confirm-governed-frame` advanced from `395286bb` to
`863762effe21008cc4d493ad388bb7fb7d336743` during inspection. Its new work concerns
runtime retry-output handling and its own records/tests, not this correction's
planning paths or the compared Change Update requirement. That worktree was
clean at the recheck. Its existing shared-surface changes remain a delivery and
integration dependency: recheck and reconcile Operations, review skills, Change
Update, and accepted owners before editing them. This planning correction touches
none of those shared delivery files and does not overwrite the other branch.
Remote observations cannot establish other machines' unpublished state.

The same-context rewrite covered the revised proposal inventory/impact/evidence,
design ownership/Documentation Plan, tasks, new delta checkpoint clauses, and
this correction handoff for the owner and implementing lifecycle agent. The
consumer explanation was rewritten to state the local action directly; task
wording names its requirement and proof. Unaffected normative clauses, scenario
titles, evidence labels, hashes, and authority boundaries were retained for
precision. No unresolved meaning remains in these targets. Editorial completion
is not independent review or acceptance.

**Automatic route:** Change Update ends at its successor checkpoint; Plan Review
Preflight receives the complete plan and packet immediately. Stop before
implementation, publication, PR creation, merge, archive, or roadmap changes.
