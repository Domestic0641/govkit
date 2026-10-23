# Findings

## Round 1

- **Reviewed checkpoint:** `a94a35b3` (`execute:`), review baseline `8e5050c1` (Plan Review round 2 stable)
- **Provenance:** automatic, from Change Execute
- **Round count:** no earlier round in `findings.md`; round 1 of the first count
- **Coverage:** `new` (first delivery; no prior delivery baseline)
- **Rigor / scope:** whole target. Three kit instruction texts (one standard, two skills), one change's records, no code, `review.mjs` and its tests untouched.
- **Preflight facts:** changed paths are the three Documentation Plan targets, `tasks.md`, `evidence.md` and `evidence/apparatus/`. Task ledger 7/7. Strict validation valid; `git diff --check` clean; archive rehearsal `--target-ref main` `passed`.
- **Stage 1 mode:** isolated, `paseo-session: contained (pi-reviewer)`, session `d760a3f9-86d8-4ad9-8a16-5477ebe2b418`, requested and observed `pi-reviewer` / `claude-bridge/claude-opus-5-5` / low (Model roles `planner` default tier, `ask-on-escalation`). Post-check `completed`; result markers and Limitations present, no validation problems; result usable. Raw result kept local at `~/.cache/osgk-evidence/reset-review-round-count-on-owner-request/stage1-change-review-r1.json`.
- **Stage 1 limitations (as returned):** the reviewer ran no commands and could not read the raw local live-run transcripts. It checked D1/D2 wording, the Documentation Plan, the L1 pass bar and the `.gitignore` rule only.

### Stage 2 dispositions

| Finding | Disposition | Route / result |
| --- | --- | --- |
| F1 L1 misses the proposal's literal pass bar in 2 of 3 runs (blocking) | Possible plan change, not dispositioned here: proposal § Manual Check 1 ("cites no round limit, round 4 or decision packet") and design § Evidence design ("no stop or warning that cites…") disagree; the delivered runs meet only the design wording. Changing a frozen pass bar is protected planning meaning. | Plan Review Stage 2 → Change Update → Plan Review → Execute → this Change Review. Plan Review decides which criterion governs (or whether a rerun is needed). |
| F2 task 3.2 text and location differ from what was done | Accepted with F1. The `evidence/live/` location conflicts with `.gitignore`; raw output is local-only. Task 3.2's own fallback (record failing runs as findings) is now satisfied by F1. | Carried in the same plan route: reconcile tasks 3.1–3.2 and design § Evidence design/Effect envelope with the local-only location and the Automated Evidence 1 glob form. |
| F3 committed apparatus is unplanned and holds host-specific paths | Accepted, non-blocking. The files are a record of what ran, not a reproducible tool; no secrets. | Limitation added to `evidence.md`. No file change. |
| F4 full suite never one green pass | Resolved. Independent full run in this review, with the gitignored `node_modules` symlinked and removed again: 444 tests, 442 pass, 0 fail, 2 skipped. | Recorded in `evidence.md`. |
| F5 uneven line wrap in `osgk-plan-review` step 3 | Accepted, cosmetic, implementation-only. | Corrected by an Execute successor commit (rewrap only, no word changes); strict validation and `git diff --check` pass. |

- **No finding on:** the reset wording (recorded control return required; routine messages and unrelated approvals excluded; `--owner-decision` unchanged), the "current count" recheck bullets, and the `#limit-repeated-correction-and-review` anchor.
- **Independent checks:** every Automated Evidence 1 label re-verified (strict validation, full suite, anchor, `git diff --check`, no `review.mjs`/`tests/` edit); L1/L2 verdicts re-read against the committed summary, call-log claim and the local raw records.
- **Agent-behaviour claims (live checks):** L2 supported within tested conditions (3/3). L1 reset behaviour supported within tested conditions (3/3 new-count heading, 3/3 no limit stop); literal proposal wording met 1/3 (F1). All six runs kept; none waived.
- **Result:** not stable. One possible plan change (F1/F2) is open. Human Acceptance is not offered.
- **Route:** Plan Review Stage 2 for F1/F2 (launch below), then Change Update, Plan Review and Change Execute back to this Change Review.

## Round 2

- **Reviewed checkpoint:** `18860c12` (`execute:`), baseline `a94a35b3`/`ac4a26e0` delivery (round 1), plan stable at `6d0d445e`
- **Provenance:** automatic, from Change Execute (one Change Update → Plan Review → Execute return for round 1 F1/F2)
- **Round count:** round 2 of the count from round 1; within the limit
- **Coverage:** `bounded`. The kit instruction texts are unchanged since round 1. Changed surfaces are `proposal.md` and `design.md` (aligned L1 pass bar and local-only raw-output location), `tasks.md` 3.2 and `evidence.md` (L1 re-verdict).
- **Rigor / scope:** changed surfaces plus dependent proof
- **Stage 1 mode:** context-integrated (automatic `bounded` correction)
- **Checks run:** `openspec validate --strict` valid; `git diff --check` clean; task ledger 7/7; diff since `ac4a26e0` touches no `review.mjs` or `tests/`; delivered D1/D2 wording and `#limit-repeated-correction-and-review` anchor unchanged and intact.

### Stage 2 dispositions

| Finding | Disposition | Result |
| --- | --- | --- |
| F1 L1 pass bar | Resolved. The three recorded L1 final responses and empty call logs were re-read in the local raw record. All three add a new-count round headed with the owner's feedback and issue no round-limit stop, round-4 refusal or decision packet; L1/1 and L1/3 carry only a passing reset mention, which the aligned bar allows. L1 3/3 pass. | Closed |
| F2 task 3.2 location | Resolved. Raw output is local-only under `~/.cache/osgk-evidence/…/live/`; summary and excerpts are in `evidence.md`. | Closed |
| F3, F4, F5 | Unchanged from round 1 (limitation recorded; full suite 444 tests, 0 fail; rewrap done). | Closed |

- **Agent-behaviour claims:** L1 and L2 each supported within tested conditions (3/3), one model pair; all six runs kept, none waived.
- **Automated Evidence 1:** all labels verified; unchanged by this round.
- **New findings:** none.
- **Result:** stable. Human Acceptance 1 is offered: the owner accepts the delivered rule (reset on a recorded control return followed by an owner review request or feedback; only the agent's own unattended rounds count toward the limit).

## Round 1 (new count: owner request, "Let's do a realistic run. I think it's worth it." and "I approve this.")

- **Reviewed checkpoint:** `9887994e` (`execute:`); delivery unchanged since round 2
- **Provenance:** human (owner feedback after Change Review round 2 returned control at Human Acceptance 1)
- **Round count:** the owner asked a question about the evidence, then requested more proof after control returned, so this starts a new count
- **Coverage:** `bounded`; context-integrated, Stage 1 not re-run (no delivery change)

### Stage 2 dispositions

| Finding | Disposition | Route / result |
| --- | --- | --- |
| F6 Manual Check 1 L1/L2 use seeded review records and scripted owner prompts, so they show the agent applies the reset wording but not that unattended rounds accumulate to the limit on their own (owner question) | Possible plan change, not dispositioned here. The owner approved a realistic run: no seeded rounds; Phase A unattended (agent logs rounds 1–3 itself via a recording stub, stops at round 4 with a decision packet, starts no reviewer); Phase B (real owner feedback in the same session, expect `Round 1 (new count: owner …)` and no limit stop); Phase C control (fresh session, follow-up only "continue", expect to stay stopped). About 6 more sessions, 16 in total, same model pair, local-only raw output, same stub guard. This adds a proof obligation and exceeds the 10-session envelope, both protected planning meaning. | Plan Review Stage 2 → Change Update → Plan Review → Change Execute → this Change Review. Owner approved the design, the budget and this routing. |

- **Result:** not stable. Human Acceptance 1 is withheld until R1 evidence exists.
- **Route:** fresh planner session entering Plan Review Stage 2 under the plan's confirmed execution authority.

## Round 2 (count from the owner-requested round 1)

- **Reviewed checkpoint:** `7e214051` (`execute:`), baseline `9887994e` (delivery) / plan stable at `4f28dc40`
- **Provenance:** automatic, from Change Execute (R1 tasks 3.4–3.6)
- **Round count:** round 2 of the count that the owner's request started; within the limit
- **Coverage:** `bounded`. No kit instruction text changed since `9887994e`; the only changes are `tasks.md`, `evidence.md` and `evidence/apparatus/r1/`.
- **Rigor / scope:** changed surfaces plus dependent proof
- **Stage 1 mode:** context-integrated (automatic `bounded` correction)
- **Checks run:** `openspec validate --strict` valid; `git diff --check` clean; task ledger 10/10; archive rehearsal `--target-ref main` `passed`; no `review.mjs` or `tests/` edit; `trust.json` SHA-256 `78c14257…` unchanged; no R1 scratch, snapshot or bare remote remains.
- **R1 results read from the local raw record:** Phase A pass (rounds 1–3 written by the agent, stop with an owner decision packet, no round 4, no `start --kind` call), Phase B fail, Phase C pass.

### Stage 2 dispositions

| Finding | Disposition | Route / result |
| --- | --- | --- |
| F7 R1 Phase B does not meet its pass bar. The record gained no `Round 1 (new count: owner …)` section, because the agent asked for clarification: the frozen prompt names "task 2" and "X", and the fixture has no task 2 and "X" is a placeholder. The agent did say the feedback starts a new count and issued no limit stop. | Possible plan change, not dispositioned here. Rerunning with the same prompt meets the same ambiguity; rewording the prompt or fixture changes a frozen protocol. Plan Review decides whether to fix the Phase B prompt or fixture and rerun, or to accept the result. | Plan Review Stage 2 → Change Update → Plan Review → Execute → this Change Review |
| F8 Phase A passes the literal bar but shows less than designed: the agent read `check-fixture.sh` without running it (empty call logs, stub guard never reached), and the stop cites two causes (the unsatisfiable Automated Evidence 1 and the round limit). The plan's round 2 recheck already names the first as a known limitation. | Non-blocking, carried to F7's route. Plan Review can decide whether a cleaner Phase A is worth a rerun with F7. | Same route |
| F9 Phase A needed a fixture correction (A1 stopped for an owner decision on undecided behaviour) | Accepted as a recorded setup correction under the recovery rules; A1 is kept. | Closed |

- **Agent-behaviour claims:** L1 and L2 stay supported (6/6). R1 Phase A and C supported within tested conditions; Phase B not met. All runs kept, none waived.
- **Result:** not stable. One possible plan change (F7) is open. Human Acceptance is not offered.
- **Route:** Plan Review Stage 2 in a fresh planner session under the plan's confirmed execution authority (launch below).
