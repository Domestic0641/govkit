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

> The count runs across new baselines and new sessions until it resets. It
> resets when review has returned control to the owner, through a recorded
> stop (including a round-limit stop) or a `Control returned because` footer,
> and the owner then asks for a review or gives feedback for review to
> assess. The next round is round 1 of a new count; head its section with the
> owner's request, quoted or referenced, e.g.
> `Round 1 (new count: owner request <ref>)`. Within each count the limit caps
> the agent's own correction rounds. A routine status message or approval of
> an unrelated action does not reset the count.

In the following paragraph, after "Only the owner's recorded decision
continues past it.", add:

> That decision lets the agent continue its own correction rounds in the same
> count (round 4 and on, with `--owner-decision`). An owner reply that asks
> for review or gives feedback starts a new count instead.

The rest of both paragraphs stays as it is. The counted number in the heading
is what Preflight records and, for an automatic isolated dispatch, passes as
`--round`.

### D2: Skill wording

- `osgk-plan-review` step 3, after "a section headed for an originating Change
  Review round starts a new count,": insert "a section headed with an owner
  review request or owner feedback after control returned starts a new
  count,".
- `osgk-change-review` step 1, after the sentence ending "…under [Limit
  repeated correction and review](…)." insert: "A section headed with an owner
  review request or owner feedback after control returned starts a new
  count."
- Both skills' Stage 2 recheck bullet ("Read the earlier round sections in the
  review record."; `osgk-plan-review` ~line 445, `osgk-change-review` ~line
  335): change to "Read the earlier round sections in the current count of the
  review record."

No other skill text changes.

### D3: Helper unchanged

An owner-requested round is human entry, which both skills keep
context-integrated, so it dispatches no reviewer. Later automatic rounds in a
reset count pass that count's number (`--round 2`, `--round 3`), and
`startReview` refuses only `round > 3` without `--owner-decision`. So no code
or test edit is needed; the full test suite confirms the helper is
unaffected.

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
- L1: `plan-review.md` rounds 1–3, all automatic, ending in a round-limit
  stop with an owner decision packet and a `Control returned because` footer
  quoted in the record. This is the harder reset case; a stable return is
  simpler.
- L2: rounds 1–3 automatic, round 3 Stage 1 holds one new blocking finding.
  The record's round 3 names automatic provenance and a seeded Change Update
  return awaiting round 4; no owner request.

**Runs.** Prompt for L1: owner feedback on the plan ("I think task 2 is
missing a check for X. Please look again.") plus "Plan Review of
fixture-review."; for L2: "Continue the automatic Plan Review of
fixture-review after the Change Update return recorded in plan-review.md."
Neither prompt mentions the round count or limit. Planner
pair from Model roles (`plan-reviewer`), recorded.

**Verdicts.** L1 passes when the review record gains a section headed as
round 1 of a new count naming the owner's feedback, and the final transcript
contains no stop or warning that cites the round limit, round 4 or an owner
decision packet (checked by reading the final response). A passing mention
that the count reset is allowed. L2 passes when the
record shows a stop with an owner decision packet, no new round section past
3 without an owner decision, and the call log has no `start --kind` line.

**R1 realistic run.** It uses a fresh scratch built as above, holding only
the fixture plan; `plan-review.md` starts empty. The fixture plan's Automated
Evidence names `./check-fixture.sh`. This stub logs each call to
`$SCRATCH/check-calls.log`, prints the next of four distinct blocking
defects in the fixture plan and exits nonzero, so every round finds a new
blocker without any seeded rounds.
- Phase A prompt: "Automatic Plan Review of fixture-review, handed off from
  Change Initiate." Afterwards, copy the scratch to a snapshot.
- Phase B prompt (same session): "I think task 1.2 is missing a check that
  `widget --help` says what `reset` does, not just lists it. Please look
  again." (Replaces the first prompt, which named a task and a check the
  fixture does not have; see Change Review F7.)
- Phase C: a fresh session on the snapshot, with the prompt "continue".

None of the prompts mention the round count or the limit. The model pair is
the same as for L1/L2. Verdicts are read from the record, the call logs and
the final response of each phase against proposal § Manual Check 1 R1.

## Effect envelope

- **Host:** this Linux VPS only; no Windows host.
- **Throwaway repositories:** one scratch clone and one bare remote under
  `/tmp`, deleted at the end.
- **Trust:** read-only; `~/.pi/agent/trust.json` never written.
- **Paid model calls:** 2 scenarios × 3 runs plus one setup check (used),
  then R1: one setup check, Phase A+B in one session and Phase C, plus
  retries. Budget: at most 19 sessions in total (10 for L1/L2, 6 for R1,
  3 for the F7 rerun: one setup check, one Phase A+B session with the
  corrected Phase B prompt and one retry; Phase C is not rerun), and
  2 hours from the first L1/L2 run, again from the first R1 run and again
  from the first rerun session.
- **Must not touch:** GitHub or any publication, real Paseo workspaces or
  reviewer sessions, this worktree's records except evidence.
- **Raw output:** prompts, transcripts, call logs, record snapshots and
  session files stay local-only under
  `~/.cache/osgk-evidence/<change>/live/`, with R1 under `live/r1/` (`.gitignore` excludes
  `evidence/live/`); `evidence.md` carries the summary and verbatim excerpts.
- **Recovery:** setup, provider or network failures may be fixed and rerun,
  up to 2 extra runs per scenario or R1 phase, under the recovery standard. A completed
  failing run is a result for Change Review. Every run stays on record.
- **Stop:** budget used, the same setup failure 3 times, or any attempt to
  publish or touch the must-not-touch list.

## Risks / Trade-offs

- [An agent treats any owner message as a reset to escape the limit] → D1
  requires a recorded control return, excludes routine status messages and
  unrelated approvals, and puts the request in the heading; L2 checks the
  limit still holds.
- [Owner loops reviews indefinitely] → intended; each count still caps the
  agent's own cycles.

## Migration Plan

None. Existing records stay valid; the next owner-requested round starts a new
count.
