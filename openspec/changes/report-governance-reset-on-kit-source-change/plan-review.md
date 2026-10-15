# Plan Review

## Preflight

Automatic entry from the first complete Change Initiate plan at
`f8ad940993e0b0bacde39d7a3bacd736cbd481ec`; immutable base `8cff3d592628df43964ce99004a846efcca676b9`.
Scope: new complete plan; Focused rigor because of in-turn source binding and
optional additions to two schema contracts. No implementation authority.
Structured OpenSpec preflight, schema-reported planning completeness and strict
validation pass. All tasks remain unchecked. Archive rehearsal against
`origin/main`: passed, paths [], detail null. Placement matches the change
branch and worktree; baseline clean.

## Isolated Stage 1

Selection source: current owner Direction, “Continue and choose Astra low”.
Selected and requested: `openai-codex/gpt-6-astra`, reasoning `low`, through
`pi-reviewer`. Independently observed model and reasoning match.
Session `c139a4cf-0bc7-49a9-b681-3e0254898219`;
`paseo-session: contained (pi-reviewer)`. Cleanup succeeded and repository
post-check completed. Configured read-only access is not an OS sandbox;
pushes and writes outside the reviewed worktree cannot be detected.
Previous Opus launch was refused for observed-pair-mismatch; no partial result
is admitted from it.

### Review Finding 1 — Failure classification is lost

Stage 1 found that design D3/tasks 3.1–3.3 change the thrown code, recording
allow-list and failure text, but the context catch unconditionally delivers
`failureDelivery("osgk-context-projection-unavailable")`.
Stage 2 independently inspected the catch and accepts this blocking plan defect.
Response: plan correction, pending owner approval. Preserve the source-change
classification through catch and retained stop. Require tests of the complete
first and subsequent agent-facing messages: specific reason, no same-turn
confirmation retry, stop retained even after re-establishment. Unrelated
failure behavior remains unchanged.

### Review Finding 2 — New-occurrence recovery is underspecified

Stage 1 found that steering/follow-up input can arrive without
`before_agent_start`, while the context hook checks the old current delivery's
source before preparing the incoming occurrence. Stage 2 independently
inspected that ordering and accepts the blocking omission; a flag reset alone
cannot establish correct recovery.
Response: plan correction, pending owner approval. Specify that a genuinely
new, correlated delivered owner occurrence ends the old stop and retires stale
delivery before fresh preparation. Cover ordinary and steering/follow-up input,
including another source change before recovery. Preserve session, worktree,
occurrence correlation and source safeguards; no in-turn rebind.

### Review Finding 3 — Documentation plan and proof are incomplete

Stage 1 found no Documentation Plan and only a links/structure check for the
operator note. Stage 2 inspected design D4 and tasks 4.1–4.2 and accepts this
blocking omission.
Response: plan correction, pending owner approval. Add a compact Documentation
Plan identifying audiences, need, canonical ownership, changed result/history
contract consumers and generated reference treatment (updates or reasoned NONE).
Require a factual walkthrough distinguishing between-message re-establishment,
in-turn stop, and the running-extension reload limitation. Retain generation
and link checks as supporting proof, not proof of factual recovery guidance.

## Proposed correction and authority boundary

Minimum complete correction: amend D3 and tasks 3.1–3.3 to carry the distinct
failure through delivery and define new-occurrence recovery; add the compact
Documentation Plan and corresponding consumer/proof tasks. A wording-only
clarification is smaller but leaves the catch and steering path unaddressed.
No new subsystem or change is needed. Preserve reset reporting, optional
nullable schema fields, no silent rebase, one stop per turn, and the reload
non-goal. Proposal/design/spec/task alignment must be checked; refine scenarios
only where needed to make the already promised recovery explicit.
Standalone objective remains unchanged; no roadmap, dependency or host action
is added. Existing validation is plan-only evidence, not implementation proof.
Future evidence must cover first/later requests, both input paths and repeated
source changes. No Human Acceptance is inferred.

Recommended route: owner approves this exact planning correction, then Change
Update -> Plan Review. No execution, publication or acceptance authority.
Status: plan not stable; all three items await correction authorization.

Stage 1 limitations: source inspection only, no test execution, archive or Git
verification by reviewer; raw incident sessions and producer reconciliation
unavailable. Presiding checks establish current placement, strict validation
and archive rehearsal, not runtime behavior.

Editorial reconciliation: owner briefing and this assessment were rewritten in
the producing context for the owner deciding the correction. The revision
leads with practical failures and the exact Update -> Review decision; necessary
identifiers, safeguards, limitations and permission boundaries are retained.

## Correction authorization and return

Owner response: “Approve”, following the explicit three-correction briefing
and Change Update → Plan Review request. All three dispositions are accepted
for that exact planning route, not execution. The Review-owned content carried
into the correction checkpoint is this approval/route entry; Update owns the
proposal, design, tasks and existing delta edits. No overlap or unrelated dirt.

The correction retains the minimum complete design: classification delivery,
next-occurrence recovery and factual documentation proof, without a new
subsystem or live-host apparatus. `skip_specs` remains absent/false because
behavior changes and the existing coherent delta remain required.

Editorial reconciliation: revised D3, Documentation Plan, tasks, delta scenario
and proposal explanation were rewritten in the producing context for the owner
and future executor. Recovery order is explicit at its point of use; exact
codes, paths, safeguards and proof obligations are retained. No unresolved
meaning was introduced.
