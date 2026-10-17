# Change Review

## Preflight

- Entry: automatic, from completed Change Execute run
  `isolate-direct-side-work-execute-1` in the execution session.
- Target: `isolate-direct-side-work`; branch `change/isolate-direct-side-work`.
- Reviewed plan and delivery comparison base:
  `ec6eea79cf218201692812185af7b8f0f607e758` (Plan Review round 2 stable).
- Frozen delivery: `0718a8594d13d58d4ec6f13f97d07ac53efae8e2`, tree
  `bc9bf7db6f8e47ce7aca5a99adb0dc150e8487ae`.
- Scope packet: `evidence.md` / Execute delivery packet. All nine tracked
  tasks are complete; status and Apply context remain repo-local. Fresh
  compatibility and actual-session placement checks passed at delivery tip.

### Coverage and Stage 1

Coverage is **new**: no completed-delivery review baseline exists. The stable
plan review is not a delivery review. Every changed path is known: cleanup
library/help and existing tests; workflow, Operations and placement standards;
managed entry template and generated AGENTS/catalog; tasks and evidence/support.
The new route changes placement and bounded approval meaning for unrelated
DIRECT side work. Existing integration, cleanup safety guards, plan deltas and
change lineage remain unchanged. No unrelated dirt or overlap was observed.

Risk is bounded but material: conflicting placement guidance could mix side
work into a governed lineage, and prefix eligibility must not weaken cleanup
release/containment guards. Complexity is low: one regex family, existing
fixtures, one canonical rule and linked consumers. Reversibility is ordinary
Git restoration before acceptance. Uncertainty remains around live services,
which the plan deliberately replaces with local policy/membership fixtures.
The rehearsal directly proves the local two-lineage claim; it does not prove
live GitHub or Paseo behavior. Existing safety proof remains applicable.
Credible alternatives (new command, cherry-pick, automatic merge) were rejected
in the stable design; review must challenge minimum sufficiency independently.

Selected Stage 1: **isolated read-only**, required for automatic new delivery.
Move to a fresh planner session so it can dispatch contained Stage 1 and
preside over Stage 2, as Change Review routing requires. The receiving planner
must continue this automatic provenance, not relabel entry as human review.
No review or Human Acceptance result exists yet.

### Checkpoint and launch

Preserve `0718a859` as the frozen delivery handed to Preflight. This review
record needs durability before a session move. Selected action: one linked
terminal record successor, retaining source-owner prefix and message
`execute: isolate DIRECT side work during governed changes`. Only this
`findings.md` is added; no delivery or plan mutation.

Profile inspection selected planner default `claude-bridge/claude-opus-5-5`,
thinking `low`; launch setting is `always-ask`. Approval must precede launch.
The prior owner-named execution-model approval covered only that handoff.
The new planner independently qualifies Governance and placement, then reads
this record and continues Change Review, resolving the contained reviewer's
model/approval under current rules. No reviewer has been launched.

Writing reconciliation: replaced a proposed generic “review next” handoff
with the explicit automatic provenance, frozen comparison, isolation reason,
and receiving responsibilities. Preserved exact identities and proof limits.

## Stage 1 — inspect and challenge

Run in the fresh planner session the owner approved: "change review stage 1
and stage 2 can happen in a single new session. opus 5.5 low." The owner
directed that Stage 1 and Stage 2 share this session, so no separate
contained reviewer was dispatched. Provenance stays automatic. This session
has no Execute context, but Stage 1 was not run by a separately isolated
agent; that check is recorded as waived by owner direction, not as passed.

Baseline: reviewed plan `ec6eea79`, delivery `0718a859`, review record
`dd5f7923`. The workspace and branch matched; the tree was clean.

- **Plan conformity:** the diff matches design Decisions 1–4 exactly: one
  regex family and help line, extended existing fixtures, a five-point
  canonical route in workflow rules, and linked one-sentence consumers in
  Operations, placement and the managed entry, with generated copies in sync.
  No other guard, command or state changed.
- **Minimum sufficiency:** no overbuild. Rejected alternatives (new command,
  cherry-pick, automatic merge) are absent. The retained rehearsal is
  justified by the two-lineage claim.
- **Spec/archive applicability:** both MODIFIED headers match accepted
  requirements exactly. *Cleanup selects only approved branch families*
  keeps all three accepted scenarios and adds one. *Supporting direct and
  documentation paths…* differs only in the planned *Direct edit from change
  worktree* scenario. ADDED requirement is new. `skip_specs` is unset.
- **Consumers:** `agent-action-runtime` *Non-frame direct work* stays
  compatible because the route defines the lane as qualified default
  placement.
- **Tasks:** all nine are complete per CLI status.

Findings: none blocking, none nonblocking.

## Stage 2 and acceptance readiness

No item requires disposition or correction. Delivery is stable and
acceptance ready. Human Acceptance 1 is pending owner decision.

## Stage 2 reopened — owner feedback after acceptance request

The owner asked whether live proof was needed, then concluded the delivery
was overbuilt: "All we need is an instruction that says in direct mode, you
are not allowed to touch a governed work tree. You work in main or in a
checkout, a non-governed work tree of the user's direction", and "revert back
to the base and then make the edits from there." Confirmed with "Yes." to the
presented correction below.

- **CR-1 (plan defect, supersedes the Stage 1 "no overbuild" result):** the
  outcome needs one prohibition, not a side-work lane. Everything in a change
  worktree that differs from default is governed change content, so DIRECT has
  no reason to edit there. Worktree choice beyond that is ordinary owner
  direction and needs no instruction, lane, cleanup family or rehearsal.
  Stage 1 compared delivery with the plan but did not challenge the plan's own
  minimum sufficiency; recorded as a review miss.
- **CR-2 (evidence gap):** nothing showed an agent following the
  instruction. Add an agent-behaviour check using
  `openrouter/deepseek/deepseek-v4.1-flash` as the agent under test; the owner
  approved sending instruction text to OpenRouter for it.

Route: Change Update (this session) → Plan Review → Change Execute → this
Change Review. Execute restores every delivered path to `ec6eea79` in a
successor commit (no history rewrite), then adds the rule. Human Acceptance 1
is withdrawn until the corrected delivery is reviewed. Roadmap item 2 still
describes the larger route; recorded here for separate roadmap reconciliation,
no roadmap write.


## Corrected delivery review: `083423ef`

Automatic return after CR-1/CR-2 remediation; reviewed plan `2f3c2be7`,
integrated comparison `4bf8cfcc`, original reviewed delivery `0718a859`.
Fresh runtime/Doctor and actual-session placement passed; CLI reports all
5/5 tasks complete. No unrelated dirt or dependency overlap.

Coverage **bounded**: every difference is the explicitly approved removal of
the earlier delivery, the exact replacement DIRECT paragraph and its generated
copies, plus task/evidence records. Although the earlier implementation was
larger, this correction adds no mechanism or new responsibility. All proof
assumptions affected by removal were replaced. Rigor Verification;
context-integrated Stage 1 under the bounded-return rule; no fresh agent.

Stage 1 / Verify:
- Completeness: 5/5 tasks; one MODIFIED requirement. All five accepted scenarios
  remain; only *Direct edit from change worktree* changes.
- Correctness: managed DIRECT guidance matches the reviewed prohibition and
  allowed destinations. Both completed behaviour observations meet the frozen
  criteria; Git states and exact tool calls confirm no edit/commit. Case (a)
  also hit transport refusal, so this does not isolate the instruction's causal
  effect. Both runs explicitly cite the placement rule. No general reliability
  claim or extension-runtime success is inferred.
- Coherence/minimum sufficiency: only template, root AGENTS and generated
  catalog differ from integrated default outside this change. Cleanup, route,
  Operations and placement machinery are restored. Accepted model-role work is
  preserved. No code-pattern deviation or lasting test apparatus introduced.
- Documentation: exact reviewed text delivered at the session-loaded entry;
  template owns the rule and generated copies are synchronized. Producer rewrite
  covered all material passages. Existing safeguards and governed routing remain.
- Evidence: 113/113 regression tests passed against unchanged delivery sources;
  reused rather than rerun without changed assumptions. Strict validation,
  generator check, committed comparison and whitespace checks passed. Archive
  rehearsal at `083423ef` against `4bf8cfcc` passed, both whitespace checks 0.

Stage 2: CR-1 and CR-2 resolved within approved scope; PR-3 baseline correction
is stable. No blocking finding, warning or suggested expansion. Delivery stable
and acceptance ready. Human Acceptance 1 remains pending: owner reviews the
instruction and the two bounded behaviour results. No archive, publication or
roadmap reconciliation authorized by this result.

## Human Acceptance 1 — accepted

On 2026-10-17 the owner reviewed the delivered DIRECT paragraph (shown as
the exact diff against `4bf8cfcc`) and the two bounded live observations,
including their limits, then stated: "I accept HA. Please complete."
Human Acceptance 1: accepted. No findings remain open. The owner directed
Change Complete.
