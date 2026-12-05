# Brief D: does govkit use fewer tokens than the old kit?

Facts and measurements; every assumption is marked **(assumed)** or **(inferred)**. All times UTC. Scripts: `/tmp/review3/scripts/` (`sess.py` per session file, `newkit.py` new kit, `mtab2.py`/`final.py` old kit, `union.py`/`dag_final.py` dagster, `size_old.py`/`size_dag.py` sizes, `toolchars.py`). Raw tables: `old_kitchanges.json`, `new_kit.json` there.

## 1. Answer first

- **Per change, the new kit costs about the same as the old one, not less, and in money a little more.** Three new-kit changes: $9.82, $25.44, $23.12 true (cache writes included). Old kit, 11 changes to the kit itself (OSGK v2, 30 Nov to 3 Dec): median $18.80, mean $19.53, range $2.16 to $43.70. Old kit, 6 feature changes in the ETL project (OSGK 2.5, Nov): median $8.98, mean $11.09.
- **In tokens it is no higher.** New: 11.3M, 33.6M, 35.4M tokens per change. Old kit changes: median 49.1M, mean 51.2M; ETL feature changes: mean 27.4M. For the two comparable new changes (about 500 to 565 delivered code and test lines) the old kit's four changes of 660 to 930 lines cost $15.0, $18.8, $26.8, $35.4 (mean $24.0) against $25.4 and $23.1 now.
- **Priced as if every session were Sonnet** (removes the model mix): new $3.18, $9.99, $10.63; old kit changes median $11.09, mean $11.50; ETL changes mean $6.96. Same story: equal. The new kit's higher money cost comes from putting the reviews on Fable ($8/$40) instead of Opus or Sonnet.
- **Per delivered line** (code plus test lines in the merged diff): new kit $4.50 and $4.51 per 100 lines for the two sizeable changes ($22.8 for the 43-line first trial); old kit aggregate $3.91 per 100 (per-change median $5.39); ETL changes $4.68. No difference one can rely on.
- **Where it moved:** the old kit spent 65% of its money in the planning session and 14% in reviews. The new kit spends 50% to 71% in reviews (second and third change) and 22% to 41% in planning. Execution is 7% to 9% (old 21%).
- **Confidence: low.** Three new changes, all changes to the kit's own approval machinery and all with the owner redirecting scope mid-change; no repeat of any change under both kits; the old figures are floors (section 7). What the evidence does support: the new kit has not yet shown the saving its design promises. What it does not support: that it is dearer in tokens.

## 2. Method

- **New kit:** every assistant message's `usage` in the pi session files, counted once (pi files only; Claude Code copies are not added **(assumed: they duplicate the pi files; not re-checked for the new kit)**). Prices: `govkit/config/prices.yaml` (Fable 8/10/0.2/40, Opus 4/5/0.2/20, Sonnet 2/2.5/0.1/10; input/cache-write/cache-read/output). **Kit-counted** = input, cache-read, output only (what the kit prints). **True** = plus cache writes.
- **Old kit, kit changes:** the old kit's own command `osgk measure "change <name>" --json`, run read-only in `~/Dev/openspec-governance-kit` (git status clean afterwards). It splits each session's log by its label (change and action) over time, finds planner sessions in Claude Code logs and workers/reviewers in pi logs, and prices with the same table (dated 2026-11-30). This is how the first review got its two figures (`final-review-worker-w3b.md:152-153`, from `evidence/real-use-baseline.txt` and `real-use-self.txt` of change `change-measurement-report`). **Check:** `guard-uncommitted-work-at-ticks` reproduces to the cent ($8.63, 212 requests, 6 sessions); `change-measurement-report` now reads $14.97 (not $12.60) because a sixth session (Sonnet, 02:12) now counts **(inferred: the first figure was taken before that session)**. The old measure already includes cache writes, so its number is "true". I recomputed kit-counted and the Sonnet column from its per-session tokens, per model, with the same table.
- **Old kit, ETL feature changes (OSGK 2.5, no labels, `osgk measure` cannot read them):** all pi logs in `~/.pi/agent/sessions/*.paseo-worktrees-2hj0i1kf-<change>--` plus Claude Code logs of the same folder, de-duplicated by (model, input, cache-write, cache-read, output) so a resumed or mirrored message counts once. Claude copies added 0 to 7 requests per change, i.e. the pi files are nearly complete there. Planner = the session with most user messages **(inferred)**. Reviews cannot be told from other opus sessions; shown as "other Opus".
- **Sizes:** new kit `git diff --numstat` over the change's commits (change 2: b80a089d0..01e6fe883; change 3: e858f17f6..ebe0d106f; change 1: the plan's merge commits, range not re-checked). Old kit: `git diff --numstat <merge>^1 <merge>`. "Code+test" = everything outside plans, capabilities, follow-ups, openspec, ideas, audit; it **includes kit text** (cards, rules, framework), as in `final-review-worker-w5.md` 2.1. ETL: sum over commits whose subject names the change, so it is gross churn (edits counted each time), **not comparable** line for line.
- tokens-as-text conversions use chars / 4 **(assumed)**.

## 3. New kit, three changes (pi logs)

| | 1 `stale-item-in-lists` | 2 `owner-facing-approvals` | 3 `observed-proofs-and-cheap-corrections` |
|---|---|---|---|
| date, window | 12-04 17:01 to 19:26 | 12-04 22:49 to 12-05 00:34 | 12-05 01:43 to 03:40 |
| elapsed | 145 min | 105 min | 117 min |
| delivered diff, code+test | 43 lines, 4 files (13 code, 30 tests) | 565 lines, 25 files (329 code, 236 tests) | 513 lines, 28 files (341 code, 172 tests) |
| delivered diff, records | 618 lines (ledger 451, plan 155, capabilities 12); records branch not counted | 1,287 lines on main (4 files); records branch not counted | 1,056 lines on main (ledger 852, plan 146, capabilities 51, template 10); records branch not counted |
| sessions | 3: one Fable lead (reviews in its own context), 2 Sonnet workers (2 worktree files) | 12: Opus planner, Sonnet research, 10 worktree files (Fable reviewers, Sonnet tasks) | 12: same shape, 10 worktree files |
| requests | 96 | 337 | 361 |
| input (M) | 0.0002 | 0.0007 | 0.0008 |
| cache-write (M) | 0.556 | 1.408 | 1.544 |
| cache-read (M) | 10.63 | 31.85 | 33.55 |
| output (M) | 0.073 | 0.328 | 0.342 |
| total tokens (M) | 11.3 | 33.6 | 35.4 |
| cost kit-counted | $4.68 (kit printed $4.19) | $14.96 (kit printed $14.27) | $13.52 |
| cost true | **$9.82** | **$25.44** | **$23.12** |
| true, all as Sonnet | $3.18 | $9.99 | $10.63 |
| owner messages (after the opening prompt) | 13 (w1b) | 10 | 18 |
| review entries in ledger (plan + delivery) | 2 plus a delivery review, same context | 5, fresh Fable | 6, fresh Fable |
| true $ by role | not split: one Fable lead did planning and reviews in one context; Sonnet workers 17 requests | planning 5.54 (planner 5.14, research 0.40); reviews 18.11; execution 1.80 | planning 9.50 (planner 8.40, research 1.10); reviews 11.47; execution 2.15 |
| share planning / reviews / execution | n/a | 22 / 71 / 7% | 41 / 50 / 9% |

Notes. Sources: `~/.pi/agent/sessions/--home-ubuntu-Dev-osgk-minimal--/2026-12-04T17-01-12*` (change 1, cut at the completion route 19:26:07; the 8 later requests, $1.00 true, are next-step talk and left out); `...2026-12-04T22-49-47*` and `22-51-39*` (change 2); `...2026-12-05T01-43-45*` and `01-47-13*` (change 3); worktree folders `--home-ubuntu-Dev-osgk-minimal-.govkit-worktrees-<change>--`. Change 1 phases from `final-review-worker-w5.md` 1.2. Change 2 totals equal `second-trial-review.md:11-17` ($14.96 / $25.44). Owner messages change 2 and 3: counted from the user records of the planner file (`/tmp/review3/scripts/um.py`): 11 and 19 records, less the opening prompt. Review rounds: ledger entries (`git show main:plans/<change>/ledger.md`).
Kit-printed figures against measured: first change $4.19 printed against $4.68 kit-counted and $9.82 true (`final-review-worker-w5.md` 1.6); second $14.27 against $14.96 and $25.44 (`second-trial-review.md:17`). For the third, the ledger has no printed cost line; the owner asked in it for an after-the-fact reliable measure (follow-up `a-change-s-cost-is-measured-reliably-aft-20261205`, ledger.md:839).

## 4. Old kit, 11 changes to the kit itself (OSGK v2, `osgk measure`)

Owner messages and approvals are the measure's own counts. Reviews = plan plus delivery review entries. "Planner" = the planner profile sessions (it also does dispose and completion); reviewers = isolated reviewer sessions; "worker" = executors and completion workers.

| change | date | code+test lines (files) | records | sess | in/cw/cr/out (M) | kit-ctd $ | true $ | Sonnet $ | elapsed min | owner msgs | reviews | planner / reviewers / workers (true $) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| dispatch-large-diff | 12-02 | 15 (2) | 522 | 2 | 0.00/0.22/4.5/0.02 | 1.16 | 2.16 | 1.19 | 21 | 1 | 2 | 1.94 / 0 / 0.22 |
| closed-agents-stay-stopped | 12-02 | 86 (8) | 1103 | 2 | 0.00/0.50/14.2/0.06 | 3.81 | 6.14 | 3.25 | 92 | 1 | 3 | 5.80 / 0 / 0.35 |
| guard-uncommitted-work-at-ticks | 11-30 | 160 (8) | 1161 | 6 | 0.00/0.73/21.8/0.11 | 5.58 | 8.63 | 5.14 | 71 | 13 | 4 | 6.17 / 0.81 / 1.65 |
| change-measurement-report | 12-01 | 664 (11) | 1933 | 6 | 0.00/1.24/39.3/0.22 | 10.09 | 14.97 | 9.19 | 256 | 7 | 4 | 9.86 / 1.71 / 3.40 |
| fast-state-commands | 12-01 | 164 (14) | 2188 | 5 | 0.00/1.33/45.4/0.24 | 11.69 | 17.53 | 10.23 | 237 | 9 | 6 | 12.46 / 2.14 / 2.93 |
| records-written-by-commands | 12-02 | 786 (30) | 1888 | 6 | 0.00/1.65/62.9/0.30 | 12.35 | 18.80 | 13.42 | 159 | 3 | 4 | 5.52 / 5.25 / 8.03 |
| kit-checks-within-limits | 12-01 | 1274 (15) | 5670 | 9 | 0.00/1.83/55.7/0.32 | 12.55 | 20.00 | 13.31 | 685 | 15 | 7 | 12.34 / 1.03 / 6.62 |
| review-and-readiness-read-facts | 12-02 | 250 (21) | 2315 | 6 | 0.00/1.54/47.3/0.25 | 13.07 | 20.73 | 11.09 | 88 | 10 | 6 | 12.88 / 5.14 / 2.71 |
| owner-stops-by-turn | 12-01 | 845 (27) | 3240 | 8 | 0.00/2.09/67.3/0.40 | 16.91 | 26.77 | 15.92 | 226 | 12 | 6 | 14.06 / 5.52 / 7.19 |
| fewer-mechanical-steps | 12-02 | 928 (27) | 3222 | 9 | 0.00/2.80/91.6/0.48 | 22.77 | 35.36 | 20.92 | 519 | 13 | 9 | 22.73 / 4.94 / 7.70 |
| testing-standard | 12-03 | 323 (11) | 5837 | 8 | 0.00/3.24/92.6/0.55 | 27.77 | 43.70 | 22.89 | 598 | 19 | 13 | 35.99 / 4.39 / 3.32 |

Totals: true $214.80, 5,495 lines, 563M tokens. Per change: true mean $19.53, median $18.80; kit-counted mean $12.52; Sonnet mean $11.50, median $11.09; tokens mean 51.2M, median 49.1M; owner messages median 10 (1 to 19); reviews median 6 (2 to 13). Role shares of true cost: planner 65%, reviewers 14%, workers 21%. Input tokens are under 0.002M in every row (cache dominates: about 96% of tokens are cache reads).
Output of `osgk measure` is kept in `/tmp/review3/scripts/m/<change>.json`. Wall-clock: the measure's active time ran 21 to 327 minutes for these.

## 5. Old kit, 6 feature changes in the ETL project (`~/Dev/dagster-etl`, OSGK 2.5, Claude and pi logs)

| change | date | code+test lines, gross (files) | records | sess | in/cw/cr/out (M) | kit-ctd $ | true $ | Sonnet $ | first to last | planner msgs (less opening) | planner / other Opus / Sonnet (true $) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| saved-queries | 11-23 | 61 (4) | 812 | 8 | 0.00/0.83/18.3/0.15 | 5.05 | 8.51 | 5.40 | 473 min | 9 | 5.14 / 1.08 / 2.34 |
| table-improvement-list | 11-23 | 211 (7) | 1345 | 5 | 0.00/0.66/16.9/0.12 | 5.34 | 8.32 | 4.54 | 112 | 9 | 6.81 / 0.74 / 0.76 |
| file-connector-skip-rows | 11-24 | 182 (8) | 764 | 10 | 0.00/0.83/24.7/0.21 | 5.86 | 8.73 | 6.63 | 86 | 11 | 1.31 / 2.88 / 4.43 |
| stop-post-run-dax-prefetch | 11-21 | 269 (3) | 905 | 8 | 0.00/1.22/14.5/0.12 | 3.92 | 9.23 | 5.68 | 311 | 10 | 6.10 / 0.99 / 2.14 |
| slow-lane-release-group-fits | 11-29 | 341 (12) | 655 | 3 | 0.00/1.18/34.3/0.15 | 9.67 | 15.35 | 7.91 | 1065 | 35 | 14.61 / 0.27 / 0.46 |
| transform-value-policy | 11-23 | 357 (13) | 581 | 13 | 0.00/1.45/48.3/0.31 | 11.43 | 16.42 | 11.57 | 221 | 21 | 6.93 / 3.00 / 6.59 |

Mean true $11.09, median $8.98; kit-counted mean $6.88; Sonnet mean $6.96; tokens mean 27.4M; planner 61%, other Opus 13%, Sonnet 25%. "First to last" includes waiting for the owner overnight, so it is not working time. These six were chosen from the 49 ETL changes archived 21 to 30 Nov because their logs hold a planner, a size could be found, and no DeepSeek model appears; `prices.yaml` lists no DeepSeek price.

## 6. Normalised

| | tokens / change | true $ / change | Sonnet $ / change | $ / 100 lines | tokens / line | owner msgs | reviews |
|---|---|---|---|---|---|---|---|
| New 1 (43 lines) | 11.3M | 9.82 | 3.18 | 22.8 | 263k | 13 | 3 (same context) |
| New 2 (565) | 33.6M | 25.44 | 9.99 | 4.50 | 59k | 10 | 5 (fresh) |
| New 3 (513) | 35.4M | 23.12 | 10.63 | 4.51 | 69k | 18 | 6 (fresh) |
| Old v2 kit changes, median of 11 | 49.1M | 18.80 | 11.09 | 5.39 | (aggregate 102k) | 10 | 6 |
| Old v2 kit, the 4 of 660 to 930 lines | 40.8 to 94.9M | 14.97 to 35.36 | 9.19 to 20.92 | 3.8 to 5.0 | | 3 to 13 | 4 to 9 |
| Old ETL feature changes, mean of 6 | 27.4M | 11.09 | 6.96 | 4.68 (gross) | 115k (gross) | about 10 | not separable |

Tokens per line looks lower for the new kit (59k to 69k against 102k to 115k) but is the weakest figure: the new changes carry many test lines (236, 172) and the two sets count lines differently. Planning plus review text per change is what the new kit trades: planner $5 to $9 (old $12 median) but reviews $11 to $18 (old $1 to $5 in reviewer sessions; some old reviews ran in the planner's context and show as planner cost).
Review cost per review: new change 2 $18.11 / 5 ledger review entries = $3.62, change 3 $11.47 / 6 = $1.91 (Fable). The fall is consistent with the re-review change shipped at e858f17f6 before change 3 (a re-review gets only what changed) **(inferred; a different plan, so not controlled)**.

## 7. Left out, and what is not counted

- Old kit changes in `openspec-governance-kit` not in the table: `execution-guards-own-workers` ($9.18, 3 sessions) and `kit-breaking-defect-fixes` ($62.84, 15 sessions, 32 owner messages): no merge commit with the change name, so no size. `retire-conversion-trace` ($12.48): its diff is 11,786 lines, nearly all deletion, so cost per line means nothing. `fix-and-prove-v2-gaps`, `governed-cutover`: `osgk measure` finds no record naming them. The earlier OSGK changes (Oct to 28 Nov, about 250) were not measurable with labels; the 6 ETL changes are a sample of 49 from 21 to 30 Nov. Three of the 13 ETL candidates I ran used DeepSeek workers (`coverage-selection`: 147M DeepSeek tokens, `checks-that-hold-under-load`: 40M); I left them out because the price table has no DeepSeek price. Other projects' sessions (e.g. paseo-remote-exec) were not examined: **not used**.
- **Floors.** `osgk measure` leaves out segments with no label ("20 segments, 78 requests" in the guard-uncommitted change's own report, `real-use-baseline.txt`; the notes line in each JSON, 2 to 177 requests); I cannot say how many belong to the change **(unknown)**. A planner started without a label of its own is listed apart (13 requests for guard-uncommitted). Owner reading time is not counted in any token figure.
- The kit's printed cost misses cache writes for the new kit; the old measure includes them. Fixed in my columns. In the new kit's first trial the kit printed $4.19 against $9.82 true.
- New change 1 was run with an early kit (same-context reviews, no Fable reviewers); it is a different regime from changes 2 and 3 and a 43-line change; do not average the three.
- Three changes, each a change to this kit's own machinery with the owner asking for more mid-change (change 3: owner messages 2, 3, 6, 7, 13, 14, 16, 17 each add or reshape scope, `um.py` listing). Old v2 changes are kit changes too, so kind is matched for them; the ETL changes are not.

## 8. Fixed overhead: text an agent must load

Old kit (OSGK v2):
- `AGENTS.md` 40,495 chars (about 10k tokens, assumed chars/4) loaded every session. `.openspec-kit/framework.md` is 739,053 chars (about 185k tokens) but is the command's source; agents get it only through prints. Not loaded whole **(inferred: it is the command's source, and tool prints are 10 to 44k chars)**. `.agents/skills/openspec-*` 140,247 chars, the older OpenSpec skills, not shown loaded.
- Each action prints a card: medians from the planner logs (34 Claude Code files, `toolchars` method): `change.write` 16,684 chars, `review.planning` 22,046, `change.execute` 575 to 11,105, `review.delivery` 30,524, `review.dispose` 19,456, `change.complete` 16,311, `change.propose` 16,492; max 44k. One change goes through about six of these, about **120k chars (about 30k tokens)**, in the planner's context, re-read from cache on every later request.
New kit (govkit):
- `AGENTS.md` 11,355 chars (11,162 at e858f17f6). `node govkit/bin/render.mjs <action>` as printed today: planning 10,583 (intent stage 8,023, open stage 5,320, whole 25,999), plan-review 4,803, execute 3,089, worker 2,432, delivery-review 3,496, completion 3,269: one change's full set **about 27.7k chars (about 7k tokens)**; all six whole: 78,105. On demand: rules 13,032 chars in five files, standards 13,559 in four; constitution 15,269.
- Measured in practice: change 1 (before the progressive cards) printed 275,503 chars of cards in 10 calls, 61% of the lead's tool output (`final-review-worker-w5.md` 1.4). Change 2's planner file shows `govkit start` 53,155 chars (13 calls) plus 18,909 chars of rules and standards (4 calls) out of 265,128 chars of tool results; those start calls matched by name only, so a floor **(inferred)**.
- What the new kit adds that the old kit did not need: each independent review gets a packet of 68 to 85 KB (about 17k to 21k tokens) plus its own reading of code (`second-trial-review.md:89`); with 5 to 6 reviews that is about 85k to 125k tokens of fresh input per change.
- So the fixed text the planner carries is about a quarter of the old kit's; the reviews bring a new fixed cost of similar size back.

## 9. What would change this verdict

- A matched pair: one change run under both kits. None exists.
- Counting the unlabelled old segments (raises old cost) and the records branch / owner reading time (raises both).
- The new kit's next changes after e858f17f6 (cheaper re-reviews, fewer owner stops): change 3 already shows $1.91 per review against $3.62; one change is not a trend.
