# Review of the change `profiles` (and `intake-setting`), 2026-12-07

Sources: plans/profiles/ledger.md (22 entries), `bin/govkit measure profiles`, pi logs in the repository folder and the profiles worktree folder, `paseo ls -a --json`, `bin/govkit follow-up list`. Times are log times (UTC). I did not read every kit output in full; claims below are ones I saw. Items not checked are marked.

## 1. Cost, time, owner's messages
- `measure profiles`: **$42.68 in 8 sessions**, 4h55m elapsed, 23 owner messages after the request, 6 review entries. Planning 63% ($26.78), reviews 16% ($6.95), tasks 19% ($8.17), research 2% ($0.79).
- Measure counts only 8 sessions. Sessions outside it, priced by me from `govkit/config/prices.yaml`: effort check 1 (12 sessions, 19:50) $0.47; effort check 2 (18 sessions, 20:03–20:07) $1.18; Haiku/Sonnet comparison (8 sessions, 20:26) $0.34; live trial `/tmp/ptrial` (4 sessions, 21:30–21:33) $1.90. About **$3.9 of trial spend** is outside the change's cost figure (the trial sessions are in the repo cwd, not the change).
- Main planner log (`…19-14-35…e5bb`, 238 assistant turns, 1.97 MB): $3.44 before 19:34 (78 turns, mostly rereading and re-asking), $15.77 from 19:34 to 22:40 (135 turns), $2.35 for `intake-setting` (25 turns). The planner is the largest cost; the first planner session (17:53–19:15, 42 turns) and two research sessions came before it.
- Elapsed: request 17:53, accepted 22:36:56 (9a836be87). Delivery review passed 21:47:44, so **~1h** went on merge, check and acceptance after it (merge conflict 21:47:57, full suite 21:48:33, 193 s).
- Owner messages in the main planner: 17, of which 12 are one word ("yes", "a", "A", "Yes"). Three were corrections/questions (below).
- **Suites and checks run (counted from the logs):**
  - Delivery-review check 1 at 21:39:33 announced "9 proofs and the project's check: 1380 s expected, 5520 s at most"; ledger entry shows the project check passed (222.2 s, `node --test tests/govkit/*.test.mjs`, ledger line 1355).
  - Second delivery check at 21:47:32 ("1 proof and the project's check: 420 s").
  - Full suite by the planner at 21:48:33 (636 tests, 193 s) after the merge stop.
  - Build worker (20:32–21:13): no single full run, but it ran per-file loops: 21:08:59 (7 files, ~84 s), 21:10:28 (3 files), 21:10:42 (11 files, ~110 s), then another 21:21:19 pair. Effectively one full run in pieces, then ledger "project check" later repeated it.
  - `intake-setting` delivery: project check again at 22:47 ("passed at the delivery review on this code").
  - **Total: 4 full-suite-equivalent runs for profiles (2 delivery checks, 1 planner, 1 piecewise by the worker) plus 1 for intake-setting, a one-line settings change.** Needed: one on the final code. The worker's piecewise run and the planner's 21:48 run repeated what the delivery check had just passed. The owner asked this at 22:47:51 ("did we need to run the full suite?"); the answer is no for `intake-setting`.
- Workers: the build session of 1.33 MB ran 102 commands, many one-off `node --test … | grep -A | head` loops (e.g. 20:37:31–20:37:52, five different pipes of the same failing test).

## 2. Stops for the owner
- 19:14:57 (212 words): effort higher than configured; owner replied 19:15:52 "but i thought this change should be on the strong planner?" and 19:16:41 quoting the kit's first look. **Owner had to correct the agent on its own model** (agent said Opus medium vs configured low).
- 19:17:58 ask, **2484 words / 14008 chars**: the whole plan text again. Owner 19:19:17: "I feel like ive approved this exact text multiple times. defect in the kit?" The agent agreed (19:20:15) it had made it worse by showing it all again. Owner: "yes to both. this is a series defect." This **repeated text the owner had already seen** (item and plan shown three times per the follow-up filed at 19:20:47). Seen again from the levels review (finding 2).
- 19:30:40 ask (555 words): review sent the plan back; four decisions in one ask (raise ratings; which model finishes planning; no plan review at low effort; two rule changes). Owner: "yes" at 19:31:49. The approval recorded in `models/profiles.yaml` reads "yes [to: switching … Fable 5.2 medium; no plan review at low effort …; the model-selection requirement and the always-on ownership rule both changed; a higher effort counts as at least its profile…]". **The owner's bracketed text covers more than a one-word yes; the "[to: …]" is the agent's gloss** and includes a rule nobody showed in that form (not checked beyond the ask text). Seen again (levels finding 1).
- 19:53:55 ask: effort check failed its own rule (Opus low 717/766/777 vs medium 757/874/882 ≈ 11%; Fable no difference). Options A (recommended) etc. Owner "a" at 20:03:14; then **"A" again at 20:25:02** after a second ask — the same decision asked twice.
- 21:23, 21:55, 22:41 asks: the 21:55 delivery ask and the completion yes at 22:36:35/22:39:44. Completion ledger entry 22 records authority "yes [to: accept and merge, keep the eleven follow-ups open, and remove the host's four role lines after the merge]". Owner said "yes" twice (22:36:35, 22:39:44); the 22:39:44 yes is the second one, after the command aborted at 22:37:04 ("Command aborted") and the merge output went to stderr (22:39:50) — **the owner was asked again after a tool failure**. Four of the scenarios were accepted as "confirmed by owner … observed: not observed: yes [to: …]", i.e. the owner's yes stands in for observation of four scenarios the owner never watched (ledger entry 22). Real defect: a yes recorded as evidence.
- 22:41:27 "approve and begin." opened intake-setting; its approval entry 1 shows the whole plan to the owner. Fine, short (2 KB).
- 22:47:51 owner asked a question plus gave a direction ("did it make sense to delegate execution … run the full suite?") — answered; 22:48:37 "yes" for the follow-ups.
- Wait times: owner could not talk to the planner while it waited on reviewers: plan reviews 19:24–19:29 and 19:40–19:45 (~5 min each), build 20:32–21:22 (~50 min across 2 sessions), delivery review 21:39–21:42. I did not check whether the planner session was mid-turn throughout (it does appear idle in `paseo ls`).

## 3. Reviews
- Plan review 1 (19:24–19:29, ~540 KB, Fable low): **12 open findings** (reviewer at low effort, a higher-effort session stopped as "weaker", etc.). Real: most were taken (ratings raised; rules changed). Cost of the round: two re-plans and a re-ask (~$3.4 planner + review; exact per-review cost not computed by me).
- Plan review 2 (19:40–19:45): 6 open findings; finding 2.1 ("Research relied on cites wrong entry numbers") was real and was corrected; the review packet carries only cited research, so a wrong number silently drops research (follow-up `a-review-packet-carries-only-the-researc-20261207`, done).
- Plan review 3: passed (ledger entry 6).
- Delivery review (21:39–21:42, entry 19): tasks 1–9 delivered, proofs pass; **one real finding**: the live trial shows planning cannot be handed on at the point a simple plan's offer is made. Fixed in a correction round (21:43 onward, ~$3 of planner turns; not exactly priced).
- Reviewers' cost: reviews total $6.95 (16%) for four rounds; the first two plan reviews found real things; a third plan review at 19:49 only to confirm a wording change.

## 4. Friction with the kit
- Errors and refusals seen (code → did it say how to fix it):
  - 19:20:47 `no-capability (retry-safe)`: yes ("--for is required").
  - 19:37:36 `record-missing`: yes (names the file). 19:38:05 `draft-invalid`: yes (gives the line). 19:38:13 `open-findings`: yes (gives the settle command). 19:38:37 `plan-invalid`: yes.
  - 19:38:27 prints "It is committed with the next route." twelve times and is labelled `ERR` — **a notice repeated 12 times and labelled as an error**. Also 19:46:17 (6 times). `bad-reason (retry-safe)` yes. `unchanged-refused` yes (long).
  - 21:30:06 `failed (stop): govkit.yaml (at main) is malformed`; 21:47:57 `merge-conflict (blocked)` with the planner then resolving by hand; completion 22:37:04 "all 1 records complete … Command aborted".
  - 19:14:42 `ls: cannot access '.govkit/drafts/plan-profiles'`.
  - 18:50:07 `follow-up takes add, set, list or show` (usage printed).
- **Kit source read to learn a format:** the main planner ran about 34 `cat/sed -n/grep -n … govkit/bin/lib/…` commands across the two planner logs (counted from the logs; e.g. 19:14:47 grep of `govkit/bin/lib/*.mjs` for first-line/config format). The plan-review worker read `models.mjs`, `launch.mjs` (36 KB), `level.mjs`, `config.mjs`, `action.mjs` in full at 19:24:37–19:27:01, but that was the reviewer's job (checking the code), not a format lookup. The build worker read `.govkit/hand/…/packet.md` via python to extract a result template (21:12:35–21:13:34: **three failed attempts** at making result.md; packet is 59,690 chars with the result template at 49,315). Seen again (levels finding 5).
- **Outputs piped, cut or sent to a file:** every `govkit start` for the main planner after the first went to a file (`/tmp/card.txt`, `/tmp/cardfull.txt`, `/tmp/pr.txt`, `/tmp/pr2.txt`, `/tmp/card2…4`, `/tmp/ex.txt`, `/tmp/ex2`, `/tmp/ex3`, `/tmp/dr.txt`, `/tmp/dr3`, `/tmp/comp.txt`, `/tmp/in2`, `/tmp/ie`, `/tmp/idr`, `/tmp/ic`) — 24 of 26 starts; only the first (17:53:54) and one other printed. The first `start planning profiles` was **45,059 chars (534 lines)**. The plan-review packet was 5 files of 51 KB + 33 KB + 36 KB + 35 KB + 5 KB. Seen again (levels finding 5): cards are cut/redirected despite the rule that a card is read whole.
- **Text typed that the command could have written:** 35 `python3 -` snippets and 8 heredoc `cat >` writes in the main planner; every `record submit` / `finding settle` carries a hand-typed `--owner "yes [to: …]"` string (3+ different ones) and `--why` lines; the settle reason was refused once for containing `<`. The worker typed its result file by script (mk.py) because the template is inside the packet.
- Hand-overs: 3 plan reviews, build as two packets (tasks 2–6, tasks 7–8), delivery review, 1 research, plus the planner's own hand-over (17:53 → 19:14, a stub session 19:13:49 with a $0.10 cost that answered a Power BI question wrongly: "This looks like a Power BI refresh error" at 19:14:07). **A planning hand-over began with a 52,972-char chat summary as its first message** (`…19-13-49…33e4`) and the agent misread it as an unrelated question: a wasted session, then a second one with a 3.4 KB summary.
- The planner could not be talked to while waiting; I did not measure the lengths exactly beyond the review windows above.

## 5. Sessions and workspaces (from `paseo ls -a --json`)
- Open/idle: `planning · profiles` (6e1edaa2), `planning · intake-setting` (b58230b8), and a running review at the time I looked (6a84e706, this review). The planner of `profiles` was left **idle but not closed** after merge.
- Closed: `plan review · profiles` (211214c8), `execution · tasks 2,3,4,5,6 · profiles` (9b3e8aac), `execution · tasks 7,8 · profiles` (dbbfbb93), `delivery review · profiles` (76ab697a), all archived 22:37:02; `execution · tasks 1 · intake-setting` (fbed0ffc, archived 22:46:58).
- 12 (19:53) + 18 (20:07) effort-check sessions and 8 comparison sessions (20:26) + 4 trial sessions, all in the repository cwd, all closed, none with a change name in their cwd.
- Sessions in the profiles worktree folder: 5 main ones plus small ones; one trial session (d551c746) was stopped by hand at 21:33:42 because it ran at low effort when medium was meant.

## 6. Follow-ups filed
- 11 filed in one commit at 22:36:41 (f822120e7) on the owner's yes, plus 3 for intake-setting. Titles seen: the-planning-card-does-not-say-which-id, the-mechanical-check-measures-from-the-l, the-capability-table-in-govkit-design-md, planning-can-be-handed-on-only-from-insi, paseo-inspect-json-keys-model-thinking-a, govkit-models-and-the-session-reading-de, govkit-docs-example-agent-run-md-still-s, after-the-first-look-two-outputs-still-n, a-worker-s-result-with-one-blank-line-to, a-session-s-use-is-recorded-under-one-mo, a-project-updated-to-a-release-that-know.
- Intake-setting: the-everyday-test-run-was-over-its-180-s-20261207 (offered; 193 s then 231 s), the-delivery-check-skips-or-narrows-the… and for-simple-work-of-a-few-lines-with-a-co… (opened 22:46–22:50).
- Already done from this change: the-scratch-trial-has-no-written-method (done), the-cost-of-a-planning-that-was-handed-o (done), a-review-packet-carries-only-the-researc (done). Duplicates of other open ones: I did not compare all eleven titles against the open list; only `when-risk-is-rated-high-the-plan-s-revie-20261207` (open, model-selection) and the 180 s follow-up overlap with earlier ones (`hand-test-mjs-127-181-s…`, done).

## 7. Defects and optimisation opportunities (most valuable first)
1. **The ask repeats the whole plan text after feedback** (2484 words at 19:17:58; owner 19:19:17). Large. Seen again; follow-up filed at 19:20:47 (name not checked against the open list).
2. **A one-word yes is recorded with a long agent-written "[to: …]"** that covers rules and options not typed by the owner (`models/profiles.yaml`; ledger entries 1, 3, 5, 22). Medium. Seen again.
3. **A yes is recorded as the observation of scenarios the owner did not watch** (ledger entry 22: four "confirmed by owner … observed: not observed"). Medium.
4. **Delivery check and full suite repeated after the merge and again for a one-line change** (4 runs; intake-setting's check on a settings line; the owner's own 22:47:51 question). Medium. Follow-up `the-everyday-test-run-was-over-its-180-s` and `the-delivery-check-skips-or-narrows-the…` partly cover it.
5. **A planning hand-over's first message is a 53 KB chat summary** and the receiving agent answered an unrelated question (19:13:49–19:14:07). Small–medium. Covered partly by `planning-can-be-handed-on-only-from-insi…` (not read in full).
6. **Effort setting wrong or unknown at start**: the owner had to point out the model/effort (19:15:52, 19:16:41); a trial session ran at the wrong effort (d551c746). Medium. Covered by `paseo-inspect-json-keys-model-thinking-a…`/`govkit-models-and-the-session-reading-de…` in part.
7. **Cards and kit output sent to files**: 24 of 26 `govkit start` runs; 45 KB first card. Medium. Seen again.
8. **Kit source read for formats** (~34 reads) and the packet's result template buried at offset 49,315 of 59,690 chars (three failed attempts at 21:13). Medium. Seen again.
9. **Notice labelled ERR and repeated 12 times** ("It is committed with the next route.", 19:38:27, 19:46:17). Small.
10. **Trial spend ($3.9) falls outside the change's cost** (measure counts 8 sessions). Small–medium.
11. **A completion run aborted and had to be asked again** (22:37:04 "Command aborted", yes again at 22:39:44). Small–medium; cause not identified.
12. **Four decisions in one yes** at 19:30:40; the owner then could not accept some and reject others. Small.
13. **Merge conflict at completion** across 5 files after a parallel change (21:47:57) — no help to resolve it besides the stop message. Small–medium.
14. **The same effort check ran twice (12 + 18 sessions)** because the first lacked power (Fable no difference, Opus 11%); the second lacked a planned size. Small.
15. **Idle planner session left open after merge** (6e1edaa2). Small.

## Not checked
Per-review cost of each correction round; exact wait times; whether each of the eleven follow-ups duplicates one already open; the 21:23, 21:55 and 22:41 asks in full; the completion command-aborted cause.

## Summary (five lines)
- profiles cost $42.68 over 4h55m with 23 owner messages, plus about $3.9 of trial sessions the measure does not count.
- The owner twice had to correct the agent (model; the repeated 2484-word plan ask), and answered the same decision "a" then "A".
- Approvals are recorded wider than a one-word yes, and four scenarios were accepted on "yes" as if observed.
- About four full-suite-equivalent runs on profiles and one on a settings-line change; only one on final code was needed.
- Top fixes: ask only what changed, cut repeated checks, stop 53 KB hand-over summaries and error-labelled notices.
