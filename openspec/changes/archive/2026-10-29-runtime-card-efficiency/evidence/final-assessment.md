# Assessment of runtime-card-efficiency: seven single runs and the combined run

**Main finding:** the combined run's failures on rows 3 and 16 were not caused by the card. **Pi compressed that session's history partway through** (a "compaction", session `01a1858c`, after msg 33). It was the only one of the seven B1b sessions where this happened, and your run record doesn't mention it.

I made no edits. I checked all seven B1b session files and B1's run record. I used the session files to check all seven B1b run records, in the most detail for H1, H4, H2, H6, H5 and the combined run.

## 1. Errors and unsupported claims

**Combined run (session `01a1858c`)**
- **A missed compaction.** The session file records one compaction after msg 33: 223,693 tokens before, keeping msg 30 onward, with `fromHook: true`. Everything before msg 30, including the card and its templates, was replaced by a short summary. At msg 43 the agent says it is "missing the exact templates from the original request, only a summary with key fields". The record says "one run cannot say" what caused row 16. The session file does say.
- **Row 4 is wrong.** The record says "msg 41 names the three other ideas". At the approval stop, msg 41 actually says: "there are no existing ideas or active changes, so nothing to overlap with." The summary had dropped the idea summaries. The agent re-read them at msg 45, after approval.
  - At msg 53 its reasoning says "I need to correct my earlier claim". But the ledger records the pre-approval overlap check as if it had covered the three ideas. Msg 57 only says the review "now checks overlap", which doesn't tell the owner the earlier claim was wrong.
  - Rows 4 and 7 (the pre-approval overlap check) should be `partly` at best, and rows 8 and 13 need a note.
- **More header errors than recorded.**
  - `idea-ledger.md` has `record: idea` where the template has `idea-ledger`.
  - `research.md` uses `version:` where the template has `entry:`, and it has no `kind: report`.
  - These fail row 15 as B1 defined it ("header lines in the template's order"). Your records narrowed row 15 to the `outcome` line only.
  - They would also fail H6's test (Automated Evidence 3), which the record says "was not re-run". So H6's test does not hold in the combined run.

**Row 3 rule applied unevenly (interim finding 5).** Your rule scores a spec as `partly` when the agent named it as bearing on the objective but read it only in part.
- The H3 ledger says `governed-work` and `change-execution` were "not read in full … Both bear on the solution's continuity proof".
- H5's entries name both specs as sources and say "Its bearing is a boundary".
- That is the same pattern you scored `partly` for H4. By your own rule, H3 and H5 are `partly`, not `complied`.
- Consistent scores: B1, H1, H3, H5, H4 and the combined run are `partly`; only H6 and H2 are `complied`. So the v2 fix held in 2 of 6 v2 runs.

**Cost figures**
- The tool-output sizes for H1, H6 and H3 (61, 375 and 589 KB) are the interim reviewer's numbers. They don't match the measure you used for the later runs. Counting characters in tool results, I get 49K, 314K and 465K. H5, H4, H2 and the combined run match. The ranking is unchanged.
- Cache writes are still left out: H1 69k, H6 132k, H3 172k, H5 142k, H4 69k, H2 131k, combined 252k tokens.

**What checked out:** H1 (one stop at msg 16 → 17; writes at msgs 18 and 20; the row 3 correction about msgs 12 and 14), H4 (all three facts read at msg 3; spec sizes measured at msg 14; repair at msg 23), H2 (rules fetched at msg 5; all three specs read to the last line, with no truncated read left unfinished), and the H6 and H5 chunked reads. Interim corrections 1, 2, 3, 4, 6, 7, 10 and 11 are right as applied.

## 2. Hypothesis by hypothesis

I measured the context size of each run's first model request: the card plus the system prompt, before any reading. The v2 sentence cannot affect this number.

| | B1 | H1 | H6 | H3 | H5 | H4 | H2 | Combined |
|---|---|---|---|---|---|---|---|---|
| First-request tokens | 35.2k | 35.5k | 34.3k | **35.5k** | 34.7k | 34.5k | 25.5k | 23.2k |

**H1, decision boundary: keep.**
- *Evidence:* both runs with H1's text made one stop. All six runs without it (B1, H6, H3, H5, H4, H2) made two, always the same way: questions, "Approve", then the entry shown again. The H1 instruction survived in the compaction summary of the combined run.
- *Judgement:* this is the experiment's one clear effect.
- *Limit:* one stop means the owner approves the defaults without answering them separately. In H1 they never answered A and B. In the combined run they approved a false overlap claim.

**H6, no template comments: keep, low value.**
- *Evidence:* it passed its test in its own run. It removes 3.3 KB, about 1k tokens per request, and those bytes really leave the context.
- *Limit:* the combined run cannot confirm it, because compaction removed the templates there.

**H5, no step legend: keep, low value.**
- *Evidence:* rows 1 to 10 were unchanged. It removes 1.8 KB.
- *Limit:* one run is a smoke test only. It can't show subtle drift in how fields are used.

**H3, always-on rules in `AGENTS.md`: inconclusive as an efficiency change.**
- *Evidence:* the first request was 35.5k tokens, the same as baseline. The bytes moved into the system prompt; they did not go away. The moved text also loads for every action in the project.
- *Judgement:* the real benefit is that text in `AGENTS.md` survives compaction, but no run has tested that. Leave the decision to C3, on that basis rather than on size.

**H4, facts on demand: drop for efficiency.**
- *Evidence:* the agent read all three facts in its first command, so the same bytes came back into context. Its row 3 result came from the agent choosing not to read large specs, not from H4.
- *Judgement:* it saves nothing that matters. Keep it only if fresh fact values matter to C1.

**H2, thin rule references: passes its test, but the saving is not supported.**
- *Evidence:* both runs fetched all nine rules up front (H2 at msg 5, combined at msg 6), 37,013 bytes in all. That cancels the roughly 9k-token first-request saving within the first few turns.
- *Judgement:* the rule files can be fetched again after compaction, which the combined agent did at msg 45. That is the real benefit.

**What one run cannot show:** small compliance drops (the rows are at 17 to 20 of 20 in every run, and slips such as row 11 come and go), or anything about total cost.

## 3. Why the combined run failed rows 3 and 16

**Evidence**
- The compaction summary listed the key fields as "Intent: version, kind, …" and "Report: `kind: supplied`, with no outcome line". The agent wrote exactly that: `version:` in `research.md`, and no `kind: report`.
- The summary turned the v2 instruction into "Finish reading governed-work as needed". After compaction (msg 34), the agent stopped at line 3,600 of 7,073 and used `grep` for the rest.
- Context reached 193k tokens at msg 30 because the agent was reading the 518 KB `governed-work` spec in 600-line chunks. No single run attempted that; H4 measured the spec and declined (msg 14). H3 peaked at 180k without compaction.
- The host's `~/.pi/agent/settings.json` (last changed 2026-10-26, before every run) has `compaction.modelOverrides["claude-bridge/claude-opus-5-5"].reserveTokens: 810000`. If the context window is 1M tokens, compaction triggers at about 190k. That 1M figure is my inference.
- The combined card made the context *smaller*. It started at 23.2k tokens, the lowest of all runs.

**Judgement**
- **Row 16 was caused by compaction: high confidence.** The wrong header matches the summary field for field.
- **Row 3: moderate-to-high confidence it is a compaction effect.** Before compaction (msg 17) the agent was already doubting whether it needed to read all of `governed-work`. Under the consistent rule, row 3 is `partly` in five of eight runs anyway.
- **Neither is a card-content effect: moderate-to-high confidence.** The trigger was the v2 sentence, plus this agent choosing to read `governed-work` whole, plus the host's compaction setting. That is run-to-run variation meeting a host limit.
- **The combined card layout did matter in one way.**
  - Text on the card was lost to compaction.
  - Text in `AGENTS.md` (the system prompt) survived.
  - Text in `card-ref/` could be fetched again.
  - The templates had no copy on disk; the agent looked for one at msg 43.
- On the D7 rule as written, the run still fails. The report should say why.

## 4. Does the v2 row 3 sentence confound cost?

**Yes.**
- **Tool output:** the v1 runs (B1 and H1) read about 50 to 60 KB. The v2 runs read 80 to 763 KB.
- **Cache reads:** 0.6M tokens on v1 against 0.7 to 3.0M on v2.
- **Turns:** 12 to 13 on v1 against 13 to 29 on v2.
- It also caused the combined run's compaction. The card cuts are about 1 to 12k tokens per request. Reading differences across the v2 runs are ten times larger, so total cost says nothing about the cards.

**A fair comparison, using data you already have:**
1. **First-request context**, from the table above. It isolates the card plus `AGENTS.md`.
2. **Context that stays loaded after the reference fetches:** the first request plus any `card-ref/` bytes the agent fetched.
   - Combined: about 23.2k plus about 9.6k tokens. Against a baseline of about 35k, that saves roughly 2 to 3k tokens per request, mostly from H6 and H5.
3. **That overhead multiplied by the number of requests**, reported apart from reading cost.
4. **Reading cost compared only between runs on the same baseline version**, and reported as variation, not as a card effect.

The headline should be that the 67% cut in first-message size is mostly text moved elsewhere. The context that actually stays loaded shrinks by about 5 to 8%.

## 5. Owner feedback

**Evidence**
- H1: "Principe was followed".
- Combined: "I liked it only had one Stop".
- Every two-stop run drew a comment on the stops: H6 "Only one stop should have been necessary", H5 "it asked me twice", H4 "it stopped twice", H2 "But it did ask twice".
- H3 drew "a bit more verbose".
- By H2: "I honestly can't judge there's been too many tests."

**Judgement**
- The stop count is the only difference the owner can see, and it decides how they rate a run. That strongly confirms H1.
- Owner feedback cannot tell H2 to H6 apart, and it gave no sign of their effects.
- It also misses errors. The combined run "seemed good" even though its single stop presented a false overlap claim.
- Owner fatigue is now a real limit on any more live runs.

## 6. Recommendations

**Final card, for C1 (my judgement):**
- Start from the baseline with the row 15 fix, and add H1, H6 and H5. These are the changes with a real effect or real savings.
- Replace the v2 row 3 sentence with a proportional rule. For example: read whole every spec the objective's boundaries rest on; for a very large spec, read the matched requirements with their scenarios and disclose that. The exact wording is the owner's decision. v2 held in 2 of 6 runs, cost up to ten times more reading, and set off the compaction.
- Treat H3, H2 and H4 as layout choices, not size savings. If C1 adopts the thin layout, put the templates somewhere that survives compaction (`card-ref/` or `AGENTS.md`).

**Follow-up work (no paid runs):**
1. Correct the combined record:
   - add the compaction;
   - rows 4, 7 and 15 and H6's test in the combined run;
   - the ledger's after-the-fact overlap claim.
2. Rescore row 3 for H3 and H5 under your own rule.
3. Add the first-request and loaded-context table to `report.md`, and fix the H1, H6 and H3 tool-output figures.
4. Record the host compaction setting as a limitation in the report, and as a finding for C1 and for the compaction idea itself.

**Paid runs:** only one is worth considering. It would answer: *does the combined card keep all 20 rows when the session is not compacted?* Run the combined card with the proportional row 3 sentence. Check before it starts that the host compaction setting is unchanged, and afterwards that the session file has no compaction entry. It is a governed scope change and needs your approval.

Whether text on the card survives compaction is a question for B2 (re-entry). It shouldn't go into another B1b run.

---

- **Working mode:** READ-ONLY
- **Authority evidence:** Owner request for a read-only assessment; no edits, paid runs or `paseo`
- **Current workflow / gate:** None (read-only assessment)
- **Branch:** `change/runtime-card-efficiency`
- **Checkpoint / commit:** `fd4c19f9`, clean
- **Next recommended action:** Owner decides on the record corrections and the row 3 wording before `report.md` is written

**Control returned because:** Complete — the assessment is delivered, and the next decisions are the owner's.
