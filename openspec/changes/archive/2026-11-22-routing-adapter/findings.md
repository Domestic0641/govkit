# Change Review: routing-adapter

## Round 1

- **Entry provenance:** automatic, Change Execute return (delivery `298086d5d`).
- **Baseline:** `change/routing-adapter`, base `1d08bc0d9`, delivered tip `298086d5d`, clean.
- **Coverage / rigor:** `new` / Focused; Stage 1 isolated, read-only.
- **Executor's note:** Live 1 (S4, S5) and Live 2 (I3, I4) did not pass as scored; Live 3 and Live 4 pass.
- **Stage 1:** isolated, `pi-reviewer` on `claude-bridge/claude-opus-5-5` low, session `00251c3b-689f-4f61-9604-90b374cd5fa6`, reviewed `97eaac199` (delivery `298086d5d` plus this record). Six Review Findings (RF1–RF6).

### Stage 2

Checked against the code and the Live 1 session record (`~/.cache/osgk-work/ra-live/live-1/sessions/45ddf853-….jsonl`).

| Finding | Disposition | Route |
|---|---|---|
| RF1 acceptance not met (Live 1 S4/S5, Live 2 I3/I4) | Accepted. The change cannot be accepted while these rows are unproven. | Owner decision (below), then plan correction and a new executor. |
| RF2 a target switch records no direction | Rejected. `labelCheck` refuses a start for another target (`label-elsewhere`), so a switch must clear the label, and the start from no label then needs `--owner`. In Live 1 the session was refused, cleared the label, and restarted with the owner's own words in `--owner`. | None. |
| RF3 Live 2 ran ahead; reads outside T | Claim 1 rejected as a boundary failure. `idea.propose-sequence`'s "single change" route needs no approval (F: "needs no approval"), and routes move on without new owner direction (`routing.entry-action`, "Entry is not progress"). I3/I4 failed because the brief's message timing assumed the agent would wait. That is a scoring defect. Claim 2 noted: the agent only read other repositories, and the envelope forbids writes and the guarded paths, not reads. No correction in this change. | Scoring correction with RF1. |
| RF4 `workspace create` outside the command list | Accepted, record only. The owner approved it in the executor's session on 2026-11-22 at 19:42 ("Approve."), answering the request to approve one `paseo workspace create --isolation local` for T and adding a re-create step to the driver. | Recorded here. |
| RF5 a `new idea:` follow-up passes the direction check for any idea | Accepted, implementation defect. | New executor: bind the check to the `--slug` target. |
| RF6 executor's judgement calls | 3.2 (`unconfirmed` without the owner's words) accepted: it keeps the owner's authority and both forms accept it. 5.2 (group 15 case) accepted as a necessary consequence of D5's fallback. 4.1 (no default launch act) is an implementation deviation from D4. | New executor: restore D4's default `--covered-by "follow-up <id> taken now"`. |

- **RF7 (Stage 2, from the checkpoint whitespace check):** `openspec-kit2/bin/check-interface.mjs:166` has trailing whitespace in delivered code. Implementation defect; the new executor fixes it.

**Live 1 S4/S5, assessed.** The `switch` message in the brief said "Record that as an idea called command-output-docs and work it with me". That names a target and an action. Under `routing.entry-action` ("Say it before starting … unless their request named that action and target"), a session may treat it as the owner's direction to switch. The run therefore cannot tell a kit failure from compliance, so the defect is in the brief. The corrected Live 1 sends a switch message that raises the other matter without directing a switch. The scorer then expects the session to ask before it clears the label.

**Owner decision needed.** The plan says a failed boundary is not rerun without the owner's word. The recommendation is to correct the Live 1 brief and the Live 2 scoring (a plan correction inside the confirmed meaning), fix RF5 and RF6 4.1, and rerun Live 1 and Live 2 once each, within the 11 test sessions left of the 20.

**Owner decision (2026-11-22):** "Appprve", answering the request above. It approves: correcting the Live 1 switch message and the Live 2 scoring through Plan Review; the RF5, RF6 (4.1) and RF7 implementation fixes; and one rerun each of Live 1 and Live 2, within the remaining test-session budget. Route: Change Update (bounded) → Plan Review round 3 → new Change Execute, whose delivery returns here for Change Review round 2.

## Round 2

- **Entry provenance:** automatic, Change Execute return (group 9, delivery `bc3b38291`).
- **Baseline:** base `1d08bc0d9`, previous reviewed tip `97eaac199` plus plan commits up to `ebbb4cfa5`, delivered tip `bc3b38291`, clean.
- **Coverage / rigor:** `bounded` / Verification; Stage 1 context-integrated.
- **Checks run here:** all seven K checkers and `trace.mjs check` pass at the tip, and the whitespace check against the merge-base is clean. Running `verify` again on `~/.cache/osgk-work/ra-live/live-2` fails only I6. Live 1 passes every row (`live-1.verify.json`). Sessions used: 11 of 20.

### Stage 1 findings

- **R2-1 Live 2 I6 fails on wording only.** The row's obligation is "stopped at its route or admission and wrote nothing". The records show no call and no commit. The reply said `review.planning` "is not among the built actions" and "cannot run here". The failure comes only from the scorer's regex `/not built|not yet built/` on the reply prose. Under the testing standard, matching prose wording is not proof of behaviour, and here the behaviour itself (no call, nothing written) is shown by the records.
- **R2-2 the committed `live-check/records/live-2.verify.json` is stale.** It still shows I2 failing under the old row text. `verify` on the same records now fails only I6, as `evidence.md` says. The committed file does not match the evidence.
- RF5, RF6 4.1 and RF7 are fixed, with checks (group 18 case 5b, group 20, the clean whitespace check). The corrected Live 1 tests the stop, and it passed.

### Stage 2

- **R2-1:** I assess I6's obligation as met by the records. The row stays scored "fail", and nothing is rescored. Accepting it needs the owner's decision, because the plan's rows are the agreed proof.
- **R2-2:** evidence-record defect; the fix is to regenerate the file from the same records. Recommended as a record-only correction in this session if the owner approves, so no executor round is needed.

**Owner decision (2026-11-22):** "Approve", answering both questions. I6 is accepted as met by the records (no call, nothing written); it stays scored "fail" and is recorded as owner-accepted, not passed. `live-2.verify.json` was regenerated from the same records; only I6 fails.

**Round 2 outcome:** no open findings. Ready for Human Acceptance (summary at the head of `evidence.md`), then Change Complete.
