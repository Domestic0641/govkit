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
is the local bare remote ([remotes.txt](evidence/apparatus/remotes.txt)).
`~/.pi/agent/trust.json` SHA-256 ([trust.before](evidence/apparatus/trust.before)) was `78c14257…` before and after setup and
after all runs. Seeds `seed-L1`/`seed-L2` are listed in [seed-commits.txt](evidence/apparatus/seed-commits.txt). Stub guard checked directly: round 4 refused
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
