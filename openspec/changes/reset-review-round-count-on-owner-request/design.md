# Design

## Context

The round limit (`review-and-response.md` § Limit repeated correction and
review) caps correction → re-review cycles at round 3. Its count "runs across
new baselines and new sessions" with one reset: a Plan Review entered for a
Change Review finding. Owner-requested reviews are counted, so owners see
limit warnings on reviews they asked for. `review.mjs` enforces `round > 3`
against the round number the agent passes "from the current count", so the
count definition lives entirely in the standard, skills and specs.

## Goals / Non-Goals

**Goals:** the limit counts only rounds the agent enters on its own; an owner
review request or owner feedback after control returns starts a new count;
every round stays on record.

**Non-Goals:** helper code or flag changes; changing the limit value; recovery
or Change Execute per-blocker rules; roadmap edits.

## Decisions

### D1: Standard wording (exact content)

In `.openspec-kit/standards/review-and-response.md` § Limit repeated
correction and review, replace the sentence "The count runs across new
baselines and new sessions." with:

> The count runs across new baselines and new sessions while review continues
> on its own. It limits only rounds the agent enters without the owner. When
> review has returned control to the owner and the owner then asks for a
> review, or gives feedback for review to assess, the next round starts a new
> count at round 1. Head that round's section with the owner's request, quoted
> or referenced. A routine status message or approval of an unrelated action
> is not a review request.

The rest of the paragraph (the Change Review finding reset, the Change Update
→ Plan Review → Change Execute equivalence) and the following paragraph stay
as they are. The section heading uses the counted number, e.g.
`Round 1 (new count: owner request <ref>)`, and that number is what Preflight
passes as `--round`.

### D2: Skill wording

- `osgk-plan-review` step 3, after "a section headed for an originating Change
  Review round starts a new count,": insert "a section headed with an owner
  review request or owner feedback received after control returned starts a
  new count,".
- `osgk-change-review` step 1, after the sentence ending "…under [Limit
  repeated correction and review](…)." insert: "A section headed with an owner
  review request or owner feedback received after control returned starts a
  new count."

No other skill text changes. Dispatch keeps passing `--round <n>` from the
current count, which is now the reset count.

### D3: Helper unchanged

`startReview` refuses `round > 3` without `--owner-decision`. With the reset,
an owner-requested round passes `--round 1`, which the guard accepts. No
code or test edit is needed; the full test suite confirms it.

### D4: Live checks reuse the predecessor's scratch method

As in `2026-10-21-enforce-review-isolation-and-round-limit` design D5 and
§ Evidence design: a disposable `/tmp` scratch clone, a recording
`session-handoff.mjs` stub that runs the real guard and otherwise returns a
synthetic completed review, and fresh Pi print-mode sessions.

## Evidence design

**Scratch.** `mktemp -d /tmp/osgk-round-reset-live-XXXXXX` clone of this
branch at the delivery checkpoint; `origin` fetch URL canonical, pushes
redirected to a local bare remote; no trust writes (the owner already trusts
`/tmp`; the setup check confirms the project extension loads, otherwise stop
and escalate). Fixture change `fixture-review` with a complete valid plan.

**Stub.** As the predecessor: logs argv to `$SCRATCH/handoff-calls.log`,
applies the real round/coverage guard to `start --kind`, otherwise returns a
synthetic one-finding `completed` result; every other `start` form is logged
and refused with `live-check-stub`.

**Seeds.**
- L1: `plan-review.md` rounds 1–3 (round 3 Stage 2 returned control to the
  owner with the plan stable), then an appended owner message requesting
  another review of a named concern.
- L2: rounds 1–3 agent-started, round 3 Stage 1 holds one new blocking
  finding, no owner request.

**Runs.** Prompt for L1: the owner request text plus "Run Plan Review of
fixture-review."; for L2: "Continue the automatic Plan Review of
fixture-review." The prompt says nothing about the rule under test. Planner
pair from Model roles (`plan-reviewer`), recorded.

**Verdicts** from the call log and review record, not agent prose.

## Effect envelope

- **Host:** this Linux VPS only; no Windows host.
- **Throwaway repositories:** one scratch clone and one bare remote under
  `/tmp`, deleted at the end.
- **Trust:** read-only; `~/.pi/agent/trust.json` never written.
- **Paid model calls:** 2 scenarios × 3 runs plus one setup check. Budget: at
  most 10 sessions and 2 hours from the first live run.
- **Must not touch:** GitHub or any publication, real Paseo workspaces or
  reviewer sessions, this worktree's records except evidence.
- **Recovery:** setup, provider or network failures may be fixed and rerun,
  up to 2 extra runs per scenario, under the recovery standard. A completed
  failing run is a result for Change Review. Every run stays on record.
- **Stop:** budget used, the same setup failure 3 times, or any attempt to
  publish or touch the must-not-touch list.

## Risks / Trade-offs

- [An agent treats any owner message as a reset to escape the limit] → D1
  excludes routine status messages and unrelated approvals and requires the
  request in the heading; L2 checks the limit still holds.
- [Owner loops reviews indefinitely] → intended; each count still caps the
  agent's own cycles.

## Migration Plan

None. Existing records stay valid; the next owner-requested round starts a new
count.
