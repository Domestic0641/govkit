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
