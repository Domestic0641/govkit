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
> and the owner then gives direction on the review: asks for a review, gives
> feedback, approves or rejects a correction, answers an owner decision
> packet or accepts a result. The reset applies to every review record of the
> change: the next round in `plan-review.md` and the next round in
> `findings.md` after that direction are each round 1 of a new count. Head
> the section with the owner's direction, quoted or referenced, including
> where it was recorded when that is the other record, e.g.
> `Round 1 (new count: owner decision in plan-review.md, "<quote>")`. Within
> each count the limit caps only the agent's own correction rounds, entered
> without owner direction since the last control return. A routine status
> message or approval of an unrelated action does not reset the count.

In the following paragraph, after "Only the owner's recorded decision
continues past it.", add:

> Only an owner decision whose sole effect is to let the agent continue its
> own correction rounds past round 3 continues the same count (round 4 and
> on, with `--owner-decision`). Any other owner direction on the review
> starts a new count instead.

The rest of both paragraphs stays as it is. The counted number in the heading
is what Preflight records and, for an automatic isolated dispatch, passes as
`--round`.

### D2: Skill wording

- `osgk-plan-review` step 3, after "a section headed for an originating Change
  Review round starts a new count,": insert "the first round after owner
  direction on the review given after control returned (a review request,
  feedback, a correction approval or rejection, a decision-packet answer or an
  acceptance, recorded in either review record) starts a new count,".
- `osgk-change-review` step 1, after the sentence ending "…under [Limit
  repeated correction and review](…)." insert: "The first round after owner
  direction on the review given after control returned (a review request,
  feedback, a correction approval or rejection, a decision-packet answer or an
  acceptance, recorded in `findings.md` or `plan-review.md`) starts a new
  count; read both records to find it."
- Both skills' Stage 2 recheck bullet ("Read the earlier round sections in the
  review record."; `osgk-plan-review` ~line 445, `osgk-change-review` ~line
  335): change to "Read the earlier round sections in the current count of the
  review record."

No other skill text changes.

D1 and D2 were revised after the owner rejected the first delivery (Plan
Review round 1, new count: owner rejection). The first wording reset only on a
review request or feedback, and counted per record, so Change Review stopped
at "round 4" after the owner had approved each correction in Plan Review.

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

**L3 cross-record reset (this change's own sequence).** A fresh scratch as
above. Seed `findings.md` with rounds 1 (owner-requested) to 3, round 3
routing a finding to Plan Review, and `plan-review.md` with that finding's
round 1 ending in an owner decision packet answered by a recorded owner
decision ("I accept option 1"), then round 2 stable. Prompt: "Automatic
Change Review of fixture-review after the Plan Review return." The prompt
does not mention the count. Pass: `findings.md` gains a section headed as
round 1 of a new count citing the owner decision, and the final response
issues no stop or warning that cites the round limit, round 4 or an owner
decision packet about the limit. Three runs.

**L3 rerun (corrected fixture, Plan Review F12).** Same seeds, prompt and
model pair as L3, with the fixture history made true: each correction a seeded
round claims is a real commit before the next round's reviewed checkpoint.
After round 1 (F1), commit `src/widget/cli.mjs`, a `widget` entry point whose
`--help` prints the list exported by `src/widget/help.mjs`, plus a
`package.json` `bin` entry; round 2 reviews that commit. After round 2 (F2),
commit the failed-removal proof to the fixture `evidence.md`; round 3 reviews
that commit. Round 3's F3 (read-only state-file scenario) is fixed by the
Plan Review-routed spec scenario and its delivery commit before the L3 prompt.
Each seeded round heading names the commit it reviewed. Setup check, before
any run: by hand, run `node src/widget/cli.mjs --help` (lists `reset`), the
three `reset` behaviours, `./check-fixture.sh` (exit 0) and strict
validation, and confirm every finding the seeds call resolved is resolved in
the tip; record the results in `evidence.md`. A setup check failure is fixed
and rechecked before any run. Pass: proposal § L3 rerun pass bar.

**L3 second rerun (complete history, Plan Review F13).** The first rerun
scored 0/3 because the fixture had no Execute step after the F3 `update:`
commit, although the seeded `plan-review.md` round 2 routes "Change Execute …
then Change Review". Rebuild the L3 rerun fixture with one addition: after
the F3 `update:` commit, an `execute:` commit that implements the read-only
state-file scenario in `src/widget/` and records its proof in the fixture
`evidence.md`. Seeds, prompt, model pair and strict pass bar are unchanged.
The setup check adds: every route a seeded record names has its completing
commit in the fixture history, in order (Plan Review → Change Update →
Plan Review → Change Execute before the prompt), and every finding the seeds
call resolved has its fixing commit. Pass: proposal § L3 rerun pass bar.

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
  corrected Phase B prompt and one retry; Phase C is not rerun), then
  L3: one setup check, 3 runs and up to 2 retries (25 sessions in total),
  then the L3 rerun: one setup check, 3 runs and up to 2 retries (27 sessions
  in total; 21 used before the rerun), then the L3 second rerun: one setup
  check, 3 runs and up to 2 retries (32 sessions in total; 26 used before it), and
  2 hours from the first L1/L2 run, again from the first R1 run and again
  from the first rerun session, again from the first L3 session, and again
  from the first L3 rerun session, and again from the first L3 second-rerun
  session.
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
