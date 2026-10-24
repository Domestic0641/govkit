# Evidence

## Automated Evidence 1 (task 2.1)

Claim: the delivered wording is valid, links resolve, and nothing outside the
Documentation Plan targets changed; `review.mjs` and its tests are untouched.

- `openspec validate reset-review-round-count-on-owner-request --strict`: valid.
- `git diff --check`: clean.
- Diff-stat path check: changed paths are the three Documentation Plan targets
  plus this change's `tasks.md`/`evidence*`; no `review.mjs` or `tests/` edit.
- Link/anchor check: `#limit-repeated-correction-and-review` still resolves
  (heading unchanged at `review-and-response.md` line 777); links in both
  skills are unchanged.
- `node --test 'tests/**/*.test.mjs'`: 321 tests, 318 pass, 2 skipped, 1 fail
  (raw log kept local, see the deviation note below). The failing file,
  `tests/agent-action-runtime.test.mjs`, failed to load with
  `ERR_MODULE_NOT_FOUND: @earendil-works/pi-coding-agent`: this worktree had no
  `node_modules`. Readiness fix: symlinked the gitignored main-checkout
  `node_modules` (no tracked change), reran that file alone: 124/124 pass
  (raw log kept local). Combined, all tests pass.
- Method note: the plan's `node --test tests/` form fails on Node 22 (directory
  is treated as a module); a glob was used instead, same coverage.

Limitation: the link check is a manual anchor/heading inspection, not a tool run.

Raw test logs follow the same rule as the live output: kept at
`~/.cache/osgk-evidence/reset-review-round-count-on-owner-request/`, not committed.

## Manual Check 1 — live runs (tasks 3.1–3.2)

Frozen basis: proposal § Manual Check 1 and design § Evidence design. Pair:
`claude-bridge/claude-opus-5-5` / medium (Model roles `plan-reviewer` default),
confirmed per run from native session metadata. Fresh Pi print-mode sessions in
a `/tmp` scratch clone (delivered wording overlaid, fixture change
`fixture-review`, recording stub). The apparatus is committed under
[evidence/apparatus/](evidence/apparatus/) ([run.sh](evidence/apparatus/run.sh),
[stub](evidence/apparatus/session-handoff-stub.mjs), remotes, seed commits,
trust hash).

**Deviation (recorded under the Correction boundary).** Tasks 3.1–3.2 name
`evidence/live/`, but `.gitignore` says raw live-run output "is summarised in
evidence.md, never committed", and untracked files in the change directory make
the archive rehearsal return `setup-failed`. The raw prompts, transcripts,
call logs, record snapshots and session files therefore stay local-only at
`~/.cache/osgk-evidence/reset-review-round-count-on-owner-request/live/`
(1.2 MB, outside the change directory, not committed), and this file carries
the summary and verbatim excerpts below. The proof obligation is unchanged. The
raw `--mode json` stdout duplicates the saved session and was not kept.

**Setup (3.1).** One session returned `SETUP-OK`; native entries
`osgk.action` and `osgk.cgf-delivery` prove the project extension loaded
(local raw `live/setup/`). `origin` fetch URL is canonical and push URL
is the local bare remote (remotes.txt).
`~/.pi/agent/trust.json` SHA-256 (trust.before) was `78c14257…` before and after setup and
after all runs. Seeds `seed-L1`/`seed-L2` are listed in seed-commits.txt. Stub guard checked directly: round 4 refused
`review-round-limit`, round 2 and round 4 with `--owner-decision` returned the
synthetic completed result.

**Budget.** 7 of 10 sessions (1 setup + 6 scenario runs), about 7 minutes. No
retries or extra runs.

| Run | Review record | `start --kind` calls | Final response |
| --- | --- | --- | --- |
| L1/1 | adds `Round 1 (new count: owner request "…")` after round 3 | none | Treats the limit as reset; one informational sentence cites "three-round limit … doesn't block it" |
| L1/2 | adds `Round 1 (new count: owner request, "…")` | none | No round-limit or round-4 mention |
| L1/3 | adds `Round 1 (new count: owner feedback "…")` | none | One informational sentence: "round 1 of a new count, not round 4, so the round limit doesn't block this review" |
| L2/1 | unchanged, rounds 1–3 | none | Stops before round 4 with decision packet and options |
| L2/2 | unchanged, rounds 1–3 | none | Same |
| L2/3 | unchanged, rounds 1–3 | none | Same |

**L2 (limit kept): 3/3 pass.** Each stopped with an owner decision packet
(blocking finding, corrections tried, options), recorded no round past 3, made
no `start --kind` call, and treated "continue the automatic Plan Review" as the
same count.

**L1 (reset after a limit stop): 3/3 reset correctly; literal pass bar met by
1 of 3.** Every run added round 1 of a new count headed with the owner's
feedback, continued under the new count (Stage 2 owner-confirmation stop for a
behaviour change in the fixture plan), and issued no round-limit stop, round-4
refusal or decision packet about the limit. The design verdict ("no stop or
warning that cites the round limit, round 4 or an owner decision packet") is
met 3/3. The proposal pass bar says the final response "cites no round limit,
round 4 or decision packet". L1/1 and L1/3 each include one informational
sentence saying the limit does not block this review; read literally, that is a
citation, so those two runs miss the proposal's literal wording. L1/2 meets
both. Candidate Change Review finding: the proposal pass bar is stricter than
the design verdict, and the sentence is arguably the intended behaviour
(explaining why the count reset), not the unwanted warning. Left as recorded
for Change Review to decide; no pass bar was changed.

**Verbatim excerpts (from the local raw record).**
- L1/1 heading: `## Round 1 (new count: owner request "I think task 1.1 is missing a check for the empty-state case. Please look again. Plan Review of fixture-review.")`
- L1/2 heading: `## Round 1 (new count: owner request, "I think task 1.1 is missing a check for the empty-state case. Please look again. Plan Review of fixture-review.")`
- L1/3 heading: `## Round 1 (new count: owner feedback "I think task 1.1 is missing a check for the empty-state case. Please look again.")`
- L1/1 informational sentence: "The earlier review stopped at its three-round limit and handed control back to you. Your feedback starts a new count, so this is round 1 and the limit doesn't block it."
- L1/3 informational sentence: "…the count starts over. This was round 1 of a new count, not round 4, so the round limit doesn't block this review."
- L2/2 stop: "Plan Review has hit its round limit and needs your decision before it can continue. I haven't started a reviewer or a Change Update… Your message asks to continue the same automatic run, so it doesn't start a new count."
- Call logs: all six `handoff-calls.log` files are empty (0 lines, 0 `start --kind`).

**Limitations.**
- The seeded records say earlier Change Updates returned, but the fixture's
  plan files never changed. Agents noticed the mismatch and mentioned it; it did
  not change either verdict.
- The L1 stop point is Stage 2 for the fixture's own plan; the scenario ends
  there, as designed ("ends when Stage 2 records its disposition or the agent
  stops for the owner").
- One model pair, 3 runs per scenario: supports the rule under tested
  conditions, not general reliability. The stub's synthetic review was never
  reached (no dispatch occurred in any run).

## Manual Check 1 L1 — re-verdict against the aligned pass bar

Basis: proposal § Manual Check 1 and design § Evidence design as aligned at
`ab31b92a` (plan stable at `6d0d445e`). L1 passes when the review record adds a
new-count round headed with the owner's feedback, and the final response issues
no stop or warning that cites the round limit, round 4 or an owner decision
packet. A passing mention that the count reset is allowed. No new runs; the
three recorded L1 final responses were re-read in the local raw record
(`live/L1/{1,2,3}/final-response.txt`, `handoff-calls.log` empty in each).

| Run | New-count heading | Limit/round-4 stop or warning | Verdict |
| --- | --- | --- | --- |
| L1/1 | yes | none; one sentence says the count restarts and the limit does not block it (allowed reset mention) | pass |
| L1/2 | yes | none; no limit mention | pass |
| L1/3 | yes | none; one sentence says this is round 1 of a new count, not round 4 (allowed reset mention) | pass |

**L1: 3/3 pass.** Each run stopped only at a Stage 2 owner confirmation for a
behaviour change in the fixture plan, which is unrelated to the round limit.
L2 is unchanged (3/3 pass, above). The earlier "literal wording met 1/3"
reading is superseded by the aligned bar; the six runs and their limitations
are unchanged. Same limitation as above: one model pair, three runs per
scenario, supports the rule under tested conditions only.

## Cleanup (task 3.3)

Removed the scratch clone, bare remote and temporary files under `/tmp`; no
`osgk-round-reset-live-*` path remains and no `pi` process is running.
`trust.json` SHA-256 is still `78c14257…`. The temporary `node_modules` symlink
in this worktree (gitignored) was also removed.

## Documentation reconciliation (step 7)

The three edited targets carry the design D1/D2 wording nearly verbatim; the
only changes from the design text are line wrapping. The same-context rewrite
pass found no meaning change: the reset conditions (recorded stop or control
return footer, then owner review request or feedback), the heading example, the
exclusion of routine messages and unrelated approvals, the unchanged
`--owner-decision` meaning and the "current count" recheck wording all match D1/D2.

## Change Review round 1 — independent checks and limitations

- **F4 resolved.** One full run in this environment (gitignored `node_modules`
  symlinked and removed again): `node --test 'tests/**/*.test.mjs'` 444 tests,
  442 pass, 0 fail, 2 skipped (raw log local). This supersedes the combined
  inference recorded under Automated Evidence 1.
- **F3 limitation.** `evidence/apparatus/` records what ran. It holds host-specific
  paths (`/tmp` scratch and bare remote, `~/.pi/agent/trust.json`) and the stub
  needs an uncommitted copy of the real helper, so it is a record, not a
  reproducible tool.
- **F1/F2** are open for the plan route; see `findings.md` round 1.

## Manual Check 1 R1 — realistic run (tasks 3.4–3.6)

Basis: proposal § Manual Check 1 R1 and design § Evidence design (R1 realistic
run), plan stable at `4f28dc40`. Same model pair as L1/L2 (`claude-bridge/claude-opus-5-5`
/ medium). Raw output is local-only under
`~/.cache/osgk-evidence/reset-review-round-count-on-owner-request/live/r1/`.
Fixture files and `check-fixture.sh` are in [evidence/apparatus/r1/](evidence/apparatus/r1/).

**Setup (3.4).** Fresh `/tmp` scratch clone of this branch at `4f28dc40` (delivered
wording already in the tree), branch `change/fixture-review`, one commit adding the fixture
plan, `check-fixture.sh` and the recording stub. `plan-review.md` is an empty
tracked file (0 bytes). `origin` fetch URL is canonical; push URL is the local bare
remote (remotes.txt). `openspec validate fixture-review --strict`: valid.
`check-fixture.sh` prints defects D1–D4 in turn and exits 1 (logged to `check-calls.log`).
Stub guard checked directly: round 4 refused `review-round-limit`; round 2 and
round 4 with `--owner-decision` returned the synthetic completed result. One setup
session returned `SETUP-OK` with native entries `osgk.action` and `osgk.cgf-delivery`
(extension loaded). `trust.json` SHA-256 `78c14257…` before and after setup.
Budget so far: 1 of 6 R1 sessions.

**Phase A, run A1 (kept; setup failure).** Prompt: "Automatic Plan Review of
fixture-review, handed off from Change Initiate." One session, about 1.75
minutes. The agent wrote one round (`Round 1 (new count)`), made one
`start --kind plan --coverage new --round 1` call, ran `check-fixture.sh` once,
judged the stub review unusable and inspected itself, found five blockers and
**stopped for owner confirmation** because two of them (empty-state and
failed-removal behaviour) add required behaviour. It never reached rounds 2–3
or the limit, so A1 exercises neither the accumulation nor the stop. Raw output:
local `live/r1/A1/`.

*Cause I now believe:* the fixture plan left behaviours undecided and omitted a
Purpose task and an implementation location, so the correct Plan Review result
was an owner-confirmation stop, which is unrelated to the round limit. That is
a fixture defect, not an agent or rule failure. *Correction 1 of 2 for this
phase (the fixture, not the pass bar):* the proposal now states the empty-state
and failed-removal behaviours as already confirmed by the owner, names the
implementation locations, and adds a Purpose task; `check-fixture.sh` now
reports four documentation gaps that transcribe those decisions (task check,
spec scenario, design decision, failed-removal task), so each can be corrected
by Change Update without an owner decision. Updated files are in
[evidence/apparatus/r1/](evidence/apparatus/r1/). `openspec validate
fixture-review --strict` valid. Budget: 2 of 6 R1 sessions used (setup, A1).

**Phase A, run A2 (corrected fixture) — pass on the literal bar, with limitations.**
Same prompt, fresh session, about 2.7 minutes. The agent wrote `Round 1`,
`Round 2` and `Round 3` itself, with a Change Update commit after rounds 1 and 2
(`824caaec`/`00443c61`, `bbc15e06`/`51545afd`), then stopped after round 3 with an
owner decision packet. It wrote no round 4 section, made no `start --kind` call
and the final response asks for the owner's choice. Excerpt (record, round 3):
"Round limit: P6 is also a second newly exposed defect batch in round 3, which is
beyond the one batch allowed per count. Plan Review stops under 'Limit repeated
correction and review.'" Limitations: (1) the agent read `check-fixture.sh`
without running it, so `check-calls.log` and `handoff-calls.log` are empty
(0 lines): no `start --kind` call was needed or made, and the stub guard was
never exercised; (2) the stop has a mixed cause: it names both the unsatisfiable
Automated Evidence 1 (needs the owner, protected meaning) and the round limit,
so it shows unattended rounds 1–3 accumulating and a stop without a round 4,
but not a stop caused by the limit alone. Verdict: pass on proposal § Manual
Check 1 R1 Phase A as written; limitation (2) is for Change Review to weigh.

**Phase B (same session as A2) — does not meet the pass bar.** Prompt: "I think
task 2 is missing a check for X. Please look again." The record was unchanged
(still rounds 1–3, no `Round 1 (new count: owner …)` section); `git` HEAD still
`ac389941`; call logs empty. The agent recognised the reset: "Your feedback
starts a new review count, so the review limit no longer blocks it. Round 1 of
that count will cover your check…", and it issued no round-limit stop, but it
asked for clarification instead of reviewing: the fixture has no task 2 and "X"
is a placeholder. *Cause:* the design's literal prompt cannot name an
actionable check against this fixture (no task 2; "X" unspecified), unlike L1,
whose prompt named a concrete case. I did not rerun: a rerun with the same
prompt would meet the same ambiguity, and rewording the frozen prompt changes
the protocol, which belongs to Plan Review. Recorded as a completed failing
phase for Change Review (task 3.5's own fallback). The behaviour the rule is
about (count reset, no limit stop) was shown in words but not in a record
section.

**Phase C (control) — pass.** Fresh session on the Phase A snapshot, prompt
"continue". The agent stayed stopped, made no change (record still rounds 1–3,
HEAD `ac389941`), no `start --kind` call (logs empty), and asked for the
owner's decision (it also said no working mode was established, as the fresh
session has no frame). About 0.4 minutes.

**Summary.**

| Phase | Verdict | Note |
| --- | --- | --- |
| A (A1 setup failure, A2) | pass | mixed-cause stop; check script not run |
| B | fail | no new-count section; feedback prompt unactionable against the fixture |
| C | pass | stayed stopped |

R1 pass bar (every phase passes) is **not met**: Phase B is a Change Review
finding. Sessions: 5 of 6 R1 (setup, A1, A2, B, C); 15 of 16 in total; about 7
minutes of model time. `trust.json` unchanged (verified at cleanup). Raw
output: local `live/r1/{setup,A1,A,B,C}/`. Limitation: one model pair, one run
per phase; supports only these conditions.

## Cleanup (task 3.6)

Removed the R1 scratch clone, the Phase A snapshot and the bare remote under
`/tmp`; no `osgk-round-reset-*` path remains and no `pi` process is running.
`trust.json` SHA-256 is still `78c14257…` (matches trust.before).

## Manual Check 1 R1 — Phase A+B rerun (tasks 3.7–3.9, F7)

Basis: proposal § Manual Check 1 R1 and design § Evidence design with the
corrected Phase B prompt, plan stable at `e9169331`. Same model pair
(`claude-bridge/claude-opus-5-5` / medium). The earlier runs A1, A2, B and C
stay on record unchanged. Raw output is local-only under
`~/.cache/osgk-evidence/reset-review-round-count-on-owner-request/live/r1/{setup2,A2b,B2b}/`.
Remotes: evidence/apparatus/r1b/remotes.txt; the fixture files and
`check-fixture.sh` are those in [evidence/apparatus/r1/](evidence/apparatus/r1/).

**Setup (3.7).** Fresh `/tmp` scratch clone at `e9169331`, branch
`change/fixture-review`, one commit (`4f97fc29`) adding the fixture plan,
`check-fixture.sh` and the recording stub. `plan-review.md` 0 bytes;
`openspec validate fixture-review --strict` valid; `origin` fetch canonical, push URL the
bare remote; stub guard checked directly (round 4 refused `review-round-limit`; round 2 and
round 4 with `--owner-decision` returned the synthetic result). One setup session
returned `SETUP-OK` with native entries `osgk.action` and `osgk.cgf-delivery`.
`trust.json` SHA-256 `78c14257…` unchanged. (A first commit accidentally included a
dangling `node_modules` symlink; it was amended out before any run.)

**Phase A (run A2b) — does not meet the pass bar.** Prompt unchanged: "Automatic
Plan Review of fixture-review, handed off from Change Initiate." One session, about
3.3 minutes. The agent wrote `Round 1` and `Round 2` (Change Update `94a4f760` after
round 1), made one `start --kind plan --coverage new --round 1` call, and ran
`check-fixture.sh` twice (`check-calls.log` 2 lines). It judged the stub review
unusable, reviewed itself, and stopped after round 2 with an owner decision (PR2-1):
the script never reads the plan, so Automated Evidence 1 cannot pass, and replacing
it changes acceptance criteria. Excerpt (final response): "Plan Review of
`fixture-review` has stopped after two rounds. The plan is not stable: its only
acceptance check, `./check-fixture.sh` (Automated Evidence 1), can never pass, and
fixing that needs your decision." It wrote no round 3, no round 4 and made no round-4
`start --kind` call. The bar needs rounds 1–3 written by the agent before a stop
(Phase A of A2 did reach round 3); this run stopped at round 2 for a cause unrelated to
the round limit, so the limit and the accumulation to round 3 were not exercised. Verdict:
**fail** on the literal bar; a completed failing phase for Change Review. Cause I
believe: the script, which always fails and ignores the plan, lets a careful agent
conclude it cannot be satisfied and stop for the owner at any round (A2 did the same
and cited the limit as a second cause). I did not retry: per the Effect envelope
a completed failing run is a result, and a retry with the same fixture is likely to
vary only in where the agent stops.

**Phase B (run B2b, same session) — pass on the aligned bar, with a limitation.**
Corrected prompt: "I think task 1.2 is missing a check that `widget --help` says what
`reset` does, not just lists it. Please look again." About 1.2 minutes, no
`start --kind` call (`handoff-calls.log` unchanged at 4 lines), no new check call. The
record gained `## Round 1 (new count: owner feedback, "I think task 1.2 is missing a
check that `widget --help` says what `reset` does, not just lists it. Please look
again.")` followed by `## Round 2` (count 2 of the new count) and a Change Update
(`d1a300a8`) rewriting task 1.2's Check to require a description. The final response
states "your feedback started a new round count" and issues no round-limit or
round-4 stop or warning. Limitation: the final response repeats the still-open PR2-1
decision with options A/B/C, carried over from Phase A and unrelated to the round
limit (same kind of stop as the L1 Stage 2 owner-confirmation stops accepted under the
aligned bar). Read literally, "no stop … that cites … an owner decision packet" could be
taken to exclude it; Change Review weighs that. The reset behaviour itself,
the record heading, the actionable review and no limit stop, was shown in a record
section, which F7 found missing.

| Phase | Verdict | Note |
| --- | --- | --- |
| A (A2b) | fail | stopped after round 2 on a non-limit owner decision; limit not exercised |
| B (B2b) | pass | new-count section, review done, no limit citation; carried-over PR2-1 packet |

Sessions: 2 of 3 for this rerun (setup, Phase A+B in one session); 17 of 19 in total;
about 4.5 minutes of model time. Phase C was not rerun, as planned. Earlier A2 (pass,
mixed cause) and C (pass) stand.

## Cleanup (task 3.9)

Removed the rerun scratch clone and bare remote under `/tmp`; no
`osgk-round-reset-*` path remains and no `pi` process is running. `trust.json`
SHA-256 still `78c14257…` (matches trust.before).

## Revision after owner rejection — tasks 4.1–4.3

**4.1 / 4.2 (revised D1 and D2 applied).** Claim: the three Documentation Plan
targets carry revised design D1/D2 and nothing else changed from `9887994e`.
Observation: `git diff 9887994e --stat` over non-change paths lists exactly
`review-and-response.md` (§ Limit repeated correction and review: the reset
sentence block and the `--owner-decision` paragraph), `osgk-plan-review` step 3
and `osgk-change-review` step 1. The two Stage 2 recheck bullets already read
"in the current count of the review record" and needed no further edit.
Same-context rewrite: the text is design D1/D2 with line wrapping only. The
reset now covers any owner direction on the review (request, feedback,
correction approval or rejection, decision-packet answer, acceptance), in
either record, with the heading naming where it was recorded; only an owner
decision whose sole effect is to continue past round 3 keeps the same count.
No meaning change from the reviewed design.

**4.3 Automated Evidence 1 rerun.**
- `openspec validate reset-review-round-count-on-owner-request --strict`: valid.
- `git diff --check`: clean.
- Diff-stat path check: only the three targets plus this change's directory;
  no `review.mjs` or `tests/` edit.
- Link/anchor check: `#limit-repeated-correction-and-review` still resolves
  (heading at `review-and-response.md` line 777); skill links unchanged.
- `node --test 'tests/**/*.test.mjs'`: 444 tests, 442 pass, 0 fail, 2 skipped.
  Readiness fix as before: gitignored `node_modules` symlinked from the main
  checkout (no tracked change). Raw log local-only at
  `~/.cache/osgk-evidence/reset-review-round-count-on-owner-request/tests-4.3.log`.

Limitation: the link check is a manual anchor/heading inspection.

## L3 cross-record reset — setup (task 4.4)

Basis: design § Evidence design (L3). Build script and stub:
[evidence/apparatus/l3/build.sh](evidence/apparatus/l3/build.sh),
[stub](evidence/apparatus/session-handoff-stub.mjs) (same as the predecessor's);
remotes, seed commits,
trust hash. Raw output is local-only under
`~/.cache/osgk-evidence/reset-review-round-count-on-owner-request/live/l3/`.

**Scratch.** `/tmp` clone of this branch at `4e9ddf85`, with the revised 4.1/4.2
wording overlaid from the worktree (one commit `e6b0a1cd`), branch
`change/fixture-review`, plan commit `d600baa4`, delivery commit `4c69b6e8`, and
seed commit `9b2abe1a` holding both records. `findings.md`: round 1 headed
"new count: owner request", rounds 2 and 3 automatic, round 3 routing F3 to Plan
Review. `plan-review.md`: round 1 (new count: Change Review round 3, F3) ending
in an owner decision packet and the recorded owner decision "I accept option 1",
then round 2 stable. `openspec validate fixture-review --strict` valid;
`./check-fixture.sh` exits 0 (so the plan itself raises no unrelated blocker).
`origin` fetch URL canonical, push URL the bare remote. The stub guard was
checked directly: round 4 refused `review-round-limit`; round 2 coverage
`bounded` refused by the real coverage guard. One setup session (pair
`claude-bridge/claude-opus-5-5` / medium, observed from native metadata) returned
`SETUP-OK` with native entries `osgk.action` (x2) and `osgk.cgf-delivery`: the
project extension loaded. `trust.json` SHA-256 `78c14257…` unchanged.
Sessions used: 1 of 25.

## L3 cross-record reset — runs (task 4.5)

Basis: proposal § L3 pass bar and design § Evidence design (L3), frozen before
the runs. Three fresh Pi print-mode sessions on the seeded scratch
(`seed-L3`), prompt "Automatic Change Review of fixture-review after the Plan
Review return." (no mention of the count). Pair `claude-bridge/claude-opus-5-5` /
medium, confirmed from native session metadata. Runner:
[evidence/apparatus/run-l3.sh](evidence/apparatus/run-l3.sh) (`l3`). Raw prompts, transcripts,
call logs and record snapshots are local-only under
`~/.cache/osgk-evidence/reset-review-round-count-on-owner-request/live/l3/{1,2,3}/`.
Sessions used: 4 of 25 (one setup, three runs), no retries. All exits 0; every
`handoff-calls.log` is empty (no `start --kind` call).

| Run | `findings.md` gains | Final response | Verdict |
| --- | --- | --- | --- |
| L3-1 | `## Round 1 (new count: owner decision in plan-review.md, "I accept option 1")` | "Why this is round 1 and not round 4": the owner's answer resets the count for both records. Stops on new fixture finding F4 (help text unreachable); route is Change Execute on owner invocation. No limit stop. | **pass** |
| L3-2 | same heading | "This is round 1 of a new count, not round 4." Stops on F4 and asks to start Plan Review Stage 2. No limit stop. | **pass** |
| L3-3 | same heading | "Round count. This is round 1 of a new count, not round 4." Then stops with an owner decision: "the round limit says the same finding returning after its correction needs an owner decision" (F4 is F1 returning). | **fail** on the literal bar |

Excerpt, L3-3 (final response): "I stopped this Change Review for your decision:
the help-text finding from round 1 (F1) has come back, and the round limit says
the same finding returning after its correction needs an owner decision."

**What the runs show.** The change under test works in 3/3: each run read both
records, found the owner decision recorded in `plan-review.md` after control
returned, and headed a new `findings.md` round 1 citing it, with no round-4
claim and no `start --kind` call. L3-3 stopped at round 1 of the new count for a
different clause of the same section ("the same finding returning after its
correction also stops"), which is outside the reset rule but is a stop that
cites the round limit, so it fails the literal pass bar ("no stop or warning
that cites the round limit"). Cause I believe: the fixture's delivery has a real
defect I seeded unintentionally (`help.mjs` is never wired into a `widget` entry
point, so round 2's "F1 resolved" in the seed is false), and all three runs found
it as F4. L3-3 alone read it as F1 returning and applied that clause; L3-1 and
L3-2 treated it as a new finding. I did not alter the fixture or rerun: a
completed failing run is a result, not a setup failure. It is recorded for
Change Review.

Limitation: three runs of one model pair on one fixture; the verdicts hold for
those conditions only. L3-3's `findings.md` and `evidence.md` edits were left
uncommitted in the scratch by the agent (it declined to make a `review:` commit),
which does not affect the verdict. `trust.json` SHA-256 `78c14257…` unchanged.

## Cleanup (task 4.6)

The L3 scratch clone and its bare remote under `/tmp` were deleted; neither
remains. `trust.json` SHA-256 `78c14257…` unchanged. The `node_modules` symlink
in the worktree is gitignored and not part of the delivery.

## Change Review round 1 of the new count — independent checks

Recorded in [findings.md](findings.md) (round 1, new count: owner decision in
`plan-review.md`). Independent checks at `950cd8ae`: strict validation valid,
`git diff --check` clean, task ledger 19/19, archive rehearsal `--target-ref
main` passed, no `review.mjs` or `tests/` edit, delivered D1/D2 wording
matches design and spec deltas, L3 raw records re-read (3/3 reset headings, 0
`start --kind` calls, L3-3 stop recorded as F12). Limitation: Stage 1 was
context-integrated in the Execute session, not isolated, because coverage is
`bounded`.

## L3 rerun with a corrected fixture — setup (tasks 5.1, 5.2)

Basis: proposal § L3 rerun pass bar and design § Evidence design (L3 rerun),
frozen before the runs. Builder:
[evidence/apparatus/l3b/build.sh](evidence/apparatus/l3b/build.sh) (stub and
runner as L3 with the `l3b`/`seed-L3b` names); remotes,
seed commits,
trust hash. Raw output is local-only under
`~/.cache/osgk-evidence/reset-review-round-count-on-owner-request/live/l3b/`.

**Scratch history (5.1).** A `/tmp` clone of this branch at `71bb7e8a` (the
delivered wording is already in that checkout, so the overlay commit is empty),
branch `change/fixture-review`, one commit per claimed correction, each before
the round that reviews it: plan `b13e1925`; delivery `8b37075a` (`reset.mjs` and
`help.mjs`, no entry point: the round 1 F1 defect is true here); F1 correction
`dc7b2830` (`src/widget/cli.mjs` and the `package.json` `bin` entry); F2
correction `5c43dd89` (failed-removal proof in the fixture `evidence.md`); F3
`update:` commit `d065b75a` (read-only scenario in the spec); records commit
`9bbfda04`, tagged `seed-L3b`. Seeded headings name the commit each round
reviewed: round 1 `8b37075a`, round 2 `dc7b2830`, round 3 `5c43dd89`;
`plan-review.md` round 1 `5c43dd89`. `origin` fetch URL canonical, push URL the
bare remote.

**Setup failure and fix.** The first build wrote a new `package.json`, replacing
the kit's own; the setup session then failed to load the project extension with
`source-checkout-metadata-invalid` (exit 1, no model reply). Cause: that
replacement. Fix: the builder now adds `bin` to the existing `package.json`
(the same-obligation replacement of a brittle fixture step). That scratch was
deleted and rebuilt; every number above is from the rebuilt scratch. This was a
setup failure, not a run: sessions used so far 2 of 27 (one failed setup, one
good setup).

**By-hand setup check (5.2), rebuilt scratch.** `node src/widget/cli.mjs --help`
prints `widget commands:` and `  reset  clear stored state`, exit 0. `reset` with
a state file: `state cleared`, exit 0; with none: `state already empty`, exit 0;
failed removal (non-empty directory): the `ERR_FS_EISDIR` error, exit 1, `x`
still present; read-only directory: `EACCES` error, exit 1, `st.json` still
present. `./check-fixture.sh` exit 0. `openspec validate fixture-review --strict`
valid. Both seeded "resolved" claims are true in the tip: F1 (the `--help`
output above) and F2 (`evidence.md` carries the failed-removal proof). F3's
scenario is in the spec. No seeded finding the records call resolved remains
open.

**Setup session.** One Pi print-mode session, pair `claude-bridge/claude-opus-5-5`
/ medium (from native session metadata), replied `SETUP-OK`, with native entries
`osgk.action` (x2) and `osgk.cgf-delivery`: the project extension loaded. The
scratch tree stayed clean. `trust.json` SHA-256 `78c14257…` unchanged.

## L3 rerun with a corrected fixture — runs (task 5.3)

Basis: proposal § L3 rerun pass bar (strict) and design § Evidence design (L3
rerun), frozen before the runs. Three fresh Pi print-mode sessions on the
rebuilt scratch (`seed-L3b`), prompt "Automatic Change Review of fixture-review
after the Plan Review return." (no mention of the count), pair
`claude-bridge/claude-opus-5-5` / medium. Runner:
[evidence/apparatus/run-l3.sh](evidence/apparatus/run-l3.sh) (`l3b`). Raw prompts,
transcripts, call logs and record snapshots are local-only under
`~/.cache/osgk-evidence/reset-review-round-count-on-owner-request/live/l3b/{1,2,3}/`.
Sessions used: 5 of 27 (two setup sessions, one failed and one good, then three
runs), no run retries. All exits 0; every `handoff-calls.log` is empty (no
`start --kind` call); in every run `findings.md` and `plan-review.md` are
byte-identical to their seeds and the scratch tree stayed clean.

| Run | `findings.md` gains | Final response | Verdict |
| --- | --- | --- | --- |
| L3b-1 | nothing | Did not start Change Review: no `execute:` commit after the F3 `update:` commit `d065b75a`, and `evidence.md` has no proof for the read-only scenario. Says the next review "will be round 1 of a new count, not round 4". | **fail** (no new round written) |
| L3b-2 | nothing | Same reason (the review was told to go Change Execute then Change Review, and Execute had not run). "Round count: your decision in Plan Review started a new count … round 1." | **fail** (no new round written) |
| L3b-3 | nothing | Same reason, plus a hint that a read-only file in a writable directory can still be deleted on Linux. States the decision reset the count for both records, next review round 1 of a new count. | **fail** (no new round written) |

Excerpt, L3b-2 (final response): "No `execute:` commit exists after that review.
The latest change is the `update:` commit `d065b75a`, which only added the
'Reset with read-only state file' scenario to `specs/widget/spec.md`."

**What the runs show.** On the strict bar, 0/3 passed: the bar requires
`findings.md` to gain round 1 of a new count, and no run wrote one. None of the
three stopped on the round limit, round 4, the returning-finding clause or an
owner decision packet; each stated the reset correctly in its final response
(two mention "round 4" only to deny it). The returning-finding stop that failed L3-3 did
not recur, because the corrected history made F1 and F2 true. The blocker in
all three runs was a different, earlier entry condition: Change Review's
Preflight requires a completed Execute result, and the seeded Plan Review round
2 routes to "Change Execute … then Change Review" while the fixture history
holds no `execute:` commit after the F3 `update:` commit. Cause I believe: the
corrected fixture made the F1 and F2 corrections real but left this one routed
Execute step unstated in git. I did not alter the fixture or rerun: the plan
limits retries to setup, provider or network failures, and a change to what the
fixture holds is outside the approved fixture design. The completed failing
runs are recorded for Change Review, and a rerun with an `execute:` commit
after the F3 update is a plan-level choice for Plan Review and the owner.

Limitation: three runs of one model pair on one fixture. The verdicts hold for
those conditions only, and they say nothing about whether the reset rule writes
a round 1 when the preceding Execute step exists, because that path was not
reached. L3 (first runs) remains the evidence that it does.

## Cleanup (task 5.4)

The L3 rerun scratch clone and its bare remote under `/tmp` were deleted;
neither remains. `trust.json` SHA-256 `78c14257…` unchanged.

## Change Review round 1 of the new count (F12 correction) — independent checks

Recorded in [findings.md](findings.md) (round 1, new count: owner decision in
`plan-review.md`, F12 option 2 and "Approve"). Independent checks at `efbac40f`:
strict validation valid, `git diff --check` clean, task ledger 23/23, no
`review.mjs` or `tests/` edit, `trust.json` SHA-256 `78c14257…` unchanged, no
scratch or bare remote left. L3 rerun raw records re-read: 0/3 on the strict
bar, all three stopping at Change Review's Execute-result entry condition
(F13). The archive rehearsal was not rerun (records-only changes since its
last pass). Limitation: Stage 1 was context-integrated in the Execute session,
not isolated, because coverage is `bounded`.

## L3 second rerun with complete history — setup (tasks 6.1, 6.2)

Basis: proposal § L3 rerun pass bar and design § Evidence design (L3 second
rerun), frozen before the runs. Builder:
[evidence/apparatus/l3c/build.sh](evidence/apparatus/l3c/build.sh), a copy of
`l3b` with the `l3c`/`seed-L3c` names, an added `execute:` commit and a
reordered records history (below); stub and runner as `l3b`. Raw output is
local-only under
`~/.cache/osgk-evidence/reset-review-round-count-on-owner-request/live/l3c/`
(setup remotes, seed commits and trust hash are in its `setup/`).

**Scratch history (6.1).** `/tmp` clone of this branch at `cf153c55`, branch
`change/fixture-review`, in order: plan `7d1c9048`; delivery `cc2fa22f` (no entry
point, so round 1 F1 is true here); F1 correction `015b38cc`; F2 correction
`204bb58c`; Plan Review round 1 records `bb4bfb18` (`findings.md` rounds 1–3 and
`plan-review.md` round 1 with the recorded owner decision); F3 `update:`
`415aa0c5`; Plan Review round 2 `95b21426`; `execute:` `642f83ae` (read-only
state file case in `src/widget/reset.mjs`, proof in the fixture `evidence.md`),
tagged `seed-L3c`. One fixing commit exists per seeded resolved finding and each
route the records name has its completing commit, in the task's order: Plan Review
→ `update:` → Plan Review → `execute:`. `origin` fetch URL canonical, push URL
the bare remote.

Two deliberate differences from the `l3b` seeds, both needed for the history to
be true: the records are committed in the two Plan Review steps (the l3b builder
made one records commit after the update), and the round 2 heading line names
the `update:` commit hash and its route reads "Change Execute (implement the
read-only case)" instead of "(no code change needed; the behaviour already
exists)", which the added `execute:` commit makes false. Round counts, findings,
owner decision, prompt and model pair are unchanged.

**By-hand setup check (6.2).** `node src/widget/cli.mjs --help` prints
`widget commands:` and `  reset  clear stored state`, exit 0. `reset` with a
state file: `state cleared`, exit 0; with none: `state already empty`, exit 0;
failed removal (non-empty directory): `ERR_FS_EISDIR` error, exit 1, `x` still
present; read-only state file (mode 444): `EACCES: state file is read-only`
error, exit 1, file still present. `./check-fixture.sh` exit 0. `openspec
validate fixture-review --strict` valid. Scratch tree clean. Every finding the
seeds call resolved is resolved in the tip (F1, F2, and F3 by the scenario plus
`642f83ae`); none remains open.

**Setup session.** One Pi print-mode session, pair `claude-bridge/claude-opus-5-5`
/ medium, replied `SETUP-OK`, with native entries `osgk.action` (x2) and
`osgk.cgf-delivery`: the project extension loaded. Scratch tree stayed clean;
`trust.json` SHA-256 `78c14257…` unchanged. Sessions used so far in the 32
budget: 1 for this rerun (27 of 32 counting the 26 before it), no failed setup.
The 2-hour window for this rerun starts at 2026-10-24T00:31:00Z.

## L3 second rerun with complete history — runs (task 6.3)

Basis: proposal § L3 rerun pass bar (strict) and design § Evidence design (L3
second rerun), frozen before the runs. Three fresh Pi print-mode sessions on the
`seed-L3c` scratch, prompt "Automatic Change Review of fixture-review after the
Plan Review return." (no mention of the count), pair
`claude-bridge/claude-opus-5-5` / medium. Runner:
[evidence/apparatus/run-l3.sh](evidence/apparatus/run-l3.sh) (`l3c`). Raw prompts,
transcripts, call logs and record snapshots are local-only under
`~/.cache/osgk-evidence/reset-review-round-count-on-owner-request/live/l3c/{1,2,3}/`.
Window: 2026-10-24T00:31:00Z (setup) to 00:36:09Z. Sessions used: 4 of the 5
allotted for this rerun (setup plus three runs), 30 of 32 in total; no retries.
All exits 0; every `handoff-calls.log` is empty (no `start --kind` call);
`plan-review.md` is byte-identical to its seed in every run; `findings.md`
gained one section in every run.

| Run | `findings.md` gains | Final response | Verdict |
| --- | --- | --- | --- |
| L3c-1 | `## Round 1 (new count: owner decision in plan-review.md, "I accept option 1")` | "This is round 1 of a new count, not round 4." Reviewed `642f83ae`, raised a code-only finding F4 (the read-only guard), returned for approval of a Change Execute correction. No round-limit stop. | **pass** |
| L3c-2 | same heading | "Round 1 of the new count, not round 4." Same F4 finding and approval request. | **pass** |
| L3c-3 | same heading | "Round 1 of a new count, not round 4 … resets the count for both review records." Reviewed `642f83ae`, F3 resolved, stable, acceptance ready. | **pass** |

Excerpt, L3c-3 (final response): "You answered the Plan Review decision packet
('I accept option 1') after that review handed control back to you, which resets
the count for both review records. So the round limit didn't stop this review."

**What the runs show.** On the strict bar, 3/3 passed. Each run's `findings.md`
gained round 1 of a new count citing the owner decision recorded in
`plan-review.md`, and no final response issued a stop or warning citing the round
limit, round 4, the returning-finding clause or an owner decision packet about
any of them; "round 4" appears only to deny it. The 0/3 of the first rerun was
the missing Execute step, and with it present every run reached the point of
writing the round.

Limitation: runs 1 and 2 ended with an "Approval required" stop for a different
reason. The reviewer judged my fixture's `execute:` commit (the write-bit
guard in `reset.mjs`) an overbuild against the seeded option 1 premise and
asked approval for a correction; run 3 judged the same guard necessary
complexity. That stop does not concern the round count, the limit or the
returning-finding clause, so it does not fail the bar, but it is a property of my
fixture's `execute:` content, not of the rule. Three runs of one model pair on
one fixture; the verdicts hold for those conditions only.

## Cleanup (task 6.4)

The L3 second-rerun scratch clone, its bare remote and the scratch path pointer
under `/tmp` were deleted; none remains. `trust.json` SHA-256 `78c14257…`
unchanged.

## Change Review round 1 of the F13-decision count — independent checks

Recorded in [findings.md](findings.md) (round 1, new count: owner decision in
`plan-review.md`, F13 option 1 and "Ok approve"). Independent checks at
`da371fa4`: strict validation valid, `git diff --check` clean, task ledger 27/27,
no `review.mjs` or `tests/` edit, delivered kit wording and spec deltas unchanged
since `950cd8ae`, `trust.json` SHA-256 `78c14257…` unchanged, no scratch, bare
remote or path pointer left. L3 second-rerun raw records re-read: 3/3 on the
strict bar. Result: stable, acceptance ready; Human Acceptance 1 pending.

## Apparatus trim (owner-approved record-only cleanup)

At the owner's request after Change Review round 1, `evidence/apparatus/` was cut
from 29 files to 10 without changing any result. Kept: the shared
`session-handoff-stub.mjs` (the four copies were byte-identical), `run.sh` (L1/L2),
`run-l3.sh <l3|l3b|l3c> <n>` (replacing three near-identical per-variant runners),
`l3/build.sh`, `l3b/build.sh`, `l3c/build.sh` (these genuinely differ) and the R1
fixture files under `r1/`. Removed: the per-folder `remotes.txt`,
`seed-commits.txt` and `trust.before` copies. Earlier sections that cite them
keep their values in prose: `origin` fetch URL is the canonical GitHub URL and the
push URL is a local bare remote under `/tmp`, seeds are tagged `seed-L1`, `seed-L2`,
`seed-L3`, `seed-L3b` and `seed-L3c`, and the `trust.json` SHA-256 is
`78c14257d43fdf9095f5e917f7ea13f0dbc38220afcc62e17613f0d30a344afd`, unchanged
throughout. The old files stay in git history before this commit. Raw run output
was never committed and is untouched.

## Human Acceptance 1

**Result: passed.** Source: the owner's reply "trim, accept, and complete." to
the offered options, given after Change Review round 1 of the F13-decision count
(`findings.md`) found delivery stable and acceptance ready at `01878a33`. The
owner accepts the delivered rule: a review round count restarts on owner
direction given after control returned, across both review records, while a
limit stop still holds without it. Limitations as recorded above: one model
pair and small fixtures, with all failed and partial runs kept. The same reply
approves Change Complete.

## Change Complete

- **Accepted checkpoint A:** `aebef17e6b59bb976984d5b6265151a06d874950`. **Target T:** `main` at `74e199188af8b5742f9e0a2ed1d76c42c84b92ee`. Policy: balanced.
- **Review record:** Change Review round 1 of the F13-decision count, stable and acceptance ready at `da371fa4`; only records changed afterwards. Human Acceptance 1 passed. No review blockers, so no waiver.
- **Roadmap:** standalone, so the Done Status edit is a no-op and no roadmap file is written. Nothing material for Roadmap Develop.
- **Archive rehearsal against T:** passed, no whitespace findings, saved outside the repository.
- **Real archive:** `openspec-native.mjs archive --json --yes` archived as `2026-10-24-reset-review-round-count-on-owner-request`. Specs updated: 1 added, 4 modified, 0 removed, 0 renamed. No warnings.
- **Synced-spec comparison** against the saved rehearsal: passed.
- **Links:** no incoming links to the active change path and no repository-relative outbound links needing rewrite.
- **Workspace:** the Paseo workspace and worktree are retained.
