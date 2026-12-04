# W5 · Token and time cost: the govkit trial against the old kit

Scope: read-only. Nothing in either repository was changed or committed. No `bin/govkit` command was run. Scripts: `/tmp/final-review/scripts/w5_*.py`.

## Assumptions

- **Brief prices** ($ per million tokens: input / cache-write / cache-read / output): Fable and Opus 15 / 18.75 / 1.5 / 75; Sonnet 3 / 3.75 / 0.3 / 15. Haiku does not occur.
- **Kit table** (`govkit/config/prices.yaml`, dated 2026-11-30; the old kit's `drafts/prices.yaml` has the same numbers): Fable 8 / 10 / 0.2 / 40; Opus 4 / 5 / 0.2 / 20; Sonnet 2 / 2.5 / 0.1 / 10. Shown only where it is needed for comparison.
- Tokens come from each assistant message's `usage`, counted once per message id. Pi JSONL is the primary source; Claude Code JSONL is a duplicate and is checked against pi (Part 1, section 1.1).
- Tool-result tokens are estimated as chars / 4.

---

## Part 1 · The trial (`stale-item-in-lists`, 2026-12-04)

### 1.1 Sessions and totals

| Session / agent | Source (primary) | Turns | Input | Cache-write | Cache-read | Output | $ brief | $ kit table |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Lead: planning, plan-review ×2, delivery-review, completion, routing (all in one context) | `~/.pi/agent/sessions/--home-ubuntu-Dev-osgk-minimal--/2026-12-04T17-01-12-076Z_01a24200-….jsonl` (17:01:12 → 19:38:43) | 87 | 200 | 515,493 | 12,151,752 | 75,240 | 33.54 | 10.54 |
| · of which up to the completion route (19:26:07) | same | 79 | 180 | 501,793 | 10,083,800 | 64,092 | 29.34 | 9.54 |
| · of which after completion (next-step talk, not the change) | same | 8 | 20 | 13,700 | 2,067,952 | 11,148 | 4.20 | 1.00 |
| Worker 1, execute round 1 (Sonnet) | `…/.govkit-worktrees-stale-item-in-lists--/2026-12-04T17-46-11-590Z_01a24229….jsonl` | 12 | 24 | 45,440 | 439,226 | 7,656 | 0.42 | 0.23 |
| Worker 2, execute round 2 (Sonnet) | `…/2026-12-04T17-55-25-717Z_01a24232….jsonl` | 5 | 10 | 9,082 | 104,320 | 1,201 | 0.08 | 0.05 |
| **Change total, to completion (3 sessions)** | | **96** | **214** | **556,315** | **10,627,346** | **72,949** | **29.84** | **9.82** |

- Lead session: the Claude Code copy (`~/.claude/projects/-home-ubuntu-Dev-osgk-minimal/5985e3d7-….jsonl`) has 86 messages with usage plus 2 zero-usage entries (`<synthetic>`, `claude-fable-5-2[1m]`). It is missing one pi message (17:45:00: input 2, cache-read 164,295, cache-write 3,567, output 34). The pi file is complete; using it avoids double counting.
- Worker copies in the Claude folder (`dfa5f159…`, `019a5fd5…`) give identical totals to the pi files.
- No sidechain records (`isSidechain` false throughout) and no `subagents/` folder: no hidden sub-agent usage.
- Models in the lead session: `claude-fable-5-2` 85 messages; `claude-opus-5-5` 2 messages (17:17:14, 17:17:31). Both are priced at the Fable/Opus rate in the brief.

### 1.2 Per phase (lead session; a phase runs from one `govkit start` to the next)

| Phase (action) | Window (UTC) | Turns | Input | Cache-write | Cache-read | Output | $ brief | $ kit | Kit route commit (trailer) |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|
| P0 setup, before first start | 17:01:12–17:01:17 | 1 | 2 | 18,149 | 0 | 227 | 0.36 | 0.19 | – |
| P1 planning, intent (1) | 17:01:17–17:38:00 | 30 | 70 | 77,036 | 2,058,719 | 26,834 | 6.55 | 2.20 | `a94232602` intent approved, 17:37:58 |
| P2 planning, intent (2) | 17:38:00–17:43:10 | 7 | 18 | 19,981 | 738,196 | 8,228 | 2.10 | 0.68 | `9455a93c2`, 17:43:08 |
| P3 planning, plan written | 17:43:10–17:44:14 | 5 | 10 | 21,392 | 612,835 | 5,594 | 1.74 | 0.56 | `b47c070fa`, 17:44:12 |
| P4 plan-review (1) | 17:44:14–17:44:46 | 3 | 6 | 11,854 | 420,084 | 2,831 | 1.06 | 0.32 | `6b21ec18c`, 17:44:44 |
| P5 execute (1): worker 1, then routed "findings" | 17:44:46–17:52:27 | 11 | 26 | 26,266 | 1,812,253 | 3,878 | 3.50 | 0.78 | `ece915e2b`, 17:52:25 |
| P6 planning, plan revised | 17:52:27–17:54:56 | 6 | 14 | 21,113 | 1,112,769 | 6,294 | 2.54 | 0.69 | `cd455b98a`, 17:54:52 |
| P7 plan-review (2) | 17:54:56–17:55:17 | 2 | 4 | 11,937 | 393,484 | 1,901 | 0.96 | 0.27 | `d28b427f1`, 17:55:15 |
| P8 execute (2): worker 2 failed; lead recorded and routed "delivered" | 17:55:17–17:57:20 | 6 | 12 | 13,764 | 1,294,765 | 1,786 | 2.33 | 0.47 | `22eacac66`, 17:57:18 |
| P9 delivery-review | 17:57:20–17:57:40 | 3 | 6 | 12,195 | 673,924 | 1,737 | 1.37 | 0.33 | `17bbf03d8`, 17:57:38 |
| P10 completion | 17:57:40–19:26:05 | 5 | 12 | 268,106 | 966,771 | 4,782 | 6.84 | 3.07 | `8abe05be4`, 19:26:07 |
| P11 after completion (next-step talk) | 19:26:05–19:38:43 | 8 | 20 | 13,700 | 2,067,952 | 11,148 | 4.20 | 1.00 | – |
| **Lead total** | | **87** | **200** | **515,493** | **12,151,752** | **75,240** | **33.54** | **10.54** | |

Breakdown of the brief-price cost of the whole lead session: cache-read $18.23 (54%), cache-write $9.67 (29%), output $5.64 (17%), input $0.00.

### 1.3 Time

| Item | Value | Source |
|---|---|---|
| Lead, first event → completion route | 17:01:13 → 19:26:07 = 144.9 min wall | pi log, first and route timestamps |
| Lead, first → last event | 17:01:13 → 19:38:43 = 157.5 min wall | pi log |
| Lead, active time (idle gaps capped at 10 min) | 61.3 min to completion; 74.0 min whole session (5-min cap: 54.5; 15-min cap: 84.0) | computed (`w5_tokens.py`) |
| Largest idle gap | 87.5 min, 17:58:12 → 19:25:44 (after the completion start, before the owner's next message) | pi log |
| Worker 1 | 17:46:11 → 17:52:02 (5.9 min) | pi worker log |
| Worker 2 | 17:55:25 → 17:56:55 (1.5 min) | pi worker log |
| Owner messages | 14 user records including the brief → 13 owner messages | pi log |
| Sessions / agents | 1 lead session + 2 worker sessions (Sonnet). Plan-review ×2 and delivery-review were done "in the same context" (ledger.md:48, 238, 343: `reviewer: same context · claude-fable-5-2`, entries 2, 6, 8); no independent reviewer ran | ledger, pi log |

### 1.4 Where the lead's tool-result tokens came from (estimated, chars / 4)

| Source (classification by the command that produced the result) | Results | Chars | Est. tokens | Share |
|---|---:|---:|---:|---:|
| (a) `govkit start <action>` card prints (10 calls) | 10 | 275,503 | 68,876 | 60.8% |
| (b) other `govkit` commands (`route`, `draft`, `follow-up`, `open`, `hand`, `status`) | 47 | 43,127 | 10,782 | 9.5% |
| (c) file reads and listings (`sed`, `cat`, `grep`, `ls`, outside govkit) | 9 | 61,562 | 15,391 | 13.6% |
| (d) everything else (git, python edit scripts, tests, mixed commands) | 12 | 72,825 | 18,206 | 16.1% |
| **Total** | **78** | **453,017** | **113,255** | 100% |

Each start card is 22.7k–37.6k chars (about 5.7k–9.4k tokens).

### 1.5 Cache-read of a growing context

| Measure | Value |
|---|---|
| Requests (lead) | 87 (79 to completion) |
| Context per request (input + cache-read + cache-write) | first 18,151; largest 267,911; mean 145,602 |
| Sum of cache-read | 12,151,752 (= requests × mean context, ~87 × 139.7k) |
| Cache-read cost, brief prices | $18.23 of $33.54 (54%); to completion $15.13 of $29.34 (52%) |

Cache-read cost is driven by turn count times context size, and the context grows with each tool result (section 1.4). Inferred: the start cards are the largest single source of growth.

### 1.6 The kit's own figures against the measured figures

Kit figures are the `Govkit-Usage` / `Govkit-Worker-Usage` trailers on the route commits (`git log`, `records` and `main`). The measured figures are the pi log, summed over each window from start to route.

| Route (commit) | Kit trailer: in / out / cached | Measured in / out / cache-read | Match |
|---|---|---|---|
| intent approved `a94232602` | 70 / 26,834 / 2,058,719 | 70 / 26,834 / 2,058,719 | exact |
| intent approved `9455a93c2` | 14 / 7,900 / 529,390 | 18 / 8,228 / 738,196 | no |
| plan written `b47c070fa` | 8 / 5,243 / 481,082 | 10 / 5,594 / 612,835 | no |
| plan-review `6b21ec18c` | 4 / 944 / 273,571 | 6 / 2,831 / 420,084 | no |
| execute findings `ece915e2b` (lead) | 24 / 3,525 / 1,638,245 | 26 / 3,878 / 1,812,253 | no |
| execute findings `ece915e2b` (worker 1) | 24 / 7,656 / 439,226 | 24 / 7,656 / 439,226 | exact |
| plan written `cd455b98a` | 14 / 6,294 / 1,112,769 | 14 / 6,294 / 1,112,769 | exact |
| plan-review `d28b427f1` | 4 / 1,901 / 393,484 | 4 / 1,901 / 393,484 | exact |
| execute delivered `22eacac66` (lead) | 10 / 1,644 / 1,087,037 | 12 / 1,786 / 1,294,765 | no |
| delivery-review `17bbf03d8` | 2 / 198 / 222,216 | 6 / 1,737 / 673,924 | no (the kit figure equals one message, 17:57:24) |
| completion `8abe05be4` | 10 / 4,622 / 714,792 | 12 / 4,782 / 966,771 | no |
| execute delivered (worker 2) | **no trailer** (`22eacac66` has only `Govkit-Usage`) | 10 / 1,201 / 104,320 | missing |

- Kit total recorded: input 184, output 66,761, cached 8,950,531. Cost printed by the kit at completion (pi log line 176, `route completion` output at 19:26:10): "cost so far: about $4.19 at list prices (184 tokens in, 66,761 out, 8,950,531 cached) · budget: 8 US dollars of model cost". I reproduced $4.19 exactly from those fields and the kit table.
- Measured change total at kit prices: $9.82 (including the cache-write cost, which the kit omits). Decomposition: $4.19 recorded + about $5.16 cache-write not recorded + about $0.47 from per-route differences and the missing worker-2 usage = $9.82.
- Budget: `plans/stale-item-in-lists/plan.md:47` says "Budget: 8 US dollars of model cost". Against that, the kit prints $4.19; measured at the kit table with cache-write it is $9.82; at brief prices, $29.84.

### 1.7 Size of the delivered change

`git diff --numstat 7e630ff63 212a00bf6` (git, read-only):

| Split | Files | Added | Removed |
|---|---|---:|---:|
| Code: `govkit/bin/lib/inputs.mjs` | 1 | 7 | 4 |
| Tests: `tests/govkit/action.test.mjs` (19 / 1), `tests/govkit/complete.test.mjs` (9 / 1) | 2 | 28 | 2 |
| **Code + tests** | 3 | **35** | **6** |
| Records: `plans/stale-item-in-lists/ledger.md` (451), `plans/stale-item-in-lists/plan.md` (155), `capabilities/wanted-items.md` (12), `govkit/PLAN.md` (1 / 1) | 4 | 619 | 1 |

The delivery-review entry (ledger.md:346, written by the lead at 17:57:37) says "35 lines added and 6 removed in three files"; that matches the code + tests split here (the three files are `inputs.mjs`, `action.test.mjs` and `complete.test.mjs`).

---

## Part 2 · The old kit (`~/Dev/openspec-governance-kit`)

### 2.1 Candidate small changes (8)

Diff = `git diff --numstat <merge-base> <second parent of the merge>` (the merged branch). "Code" = files that are neither tests nor records; "records" = `openspec/`, `roadmaps/`, `follow-ups/`, `improvements/`, `ideas/`, `experiments/`, `apparatus/`. Code therefore includes kit text under `.openspec-kit/` (framework, templates).

| # | Change | Merged (commit, date) | Code files / lines | Test lines | Record lines | Logs found, by phase (paths in 2.2 and 2.3) | Missing |
|---|---|---|---|---:|---:|---|---|
| 1 | `guard-uncommitted-work-at-ticks` | 812544ba2, 2026-11-30 | 8 / 160 | 0 | 1,161 | reviewer ×2 (Opus), executor ×2 (Sonnet): worktree folder, Claude and pi | planner (kit ID `86862d18…`) and completion worker (`b78c3226…`) not located |
| 2 | `fast-state-commands` | c37ca2252, 2026-12-01 | 14 / 164 | 0 | 2,188 | reviewer review.planning (Opus, 19:04) and review.dispose (Opus, 22:10); executor ×2 (Sonnet, 21:49–22:10) | planning (change.write) and completion not located |
| 3 | `review-and-readiness-read-facts` | 248e37d83, 2026-12-02 | 21 / 250 | 0 | 2,315 | reviewer (Fable, review.planning, 23:35), executor ×2 (Sonnet), reviewer (Opus, review.dispose, 00:05) | planner and completion not located |
| 4 | `testing-standard` | e214ba479, 2026-12-03 | 11 / 323 | 0 | 5,837 | 8 sessions: change.write (2 small), reviewer ×2 (Opus, Fable), executor ×4 (Sonnet) | main planning session; completion |
| 5 | `change-measurement-report` | 4f84a5a1f, 2026-12-01 | 11 / 664 | 0 | 1,933 | reviewer ×2 (Opus), executor ×3 (Sonnet) | planner (kit ID `b926ce39…`, 152 requests) not located |
| 6 | `canonicalize-preflight-root-identity` | ee0d64ddf, 2026-10-15 | 1 / 35 | 51 (1 file) | 659 | Paseo metadata only: 4 agents (titles: "Initiate…", "Plan Review stable -> Change Execute", "OSGK isolated review…", "Continue change…") | **No transcripts for any phase** (Paseo records are metadata only, 1.5 KB each) |
| 7 | `restore-governance-reminder-after-compaction` | 3be5c969d, 2026-10-15 | 3 / 43 | 77 (1 file) | 433 | Paseo metadata only: 10 agents (Initiate, Execute, 3× isolated review, 2× compaction-check, …) | **No transcripts** |
| 8 | `make-windows-launcher-diagnostics-accurate` | ef5c14377, 2026-09-19 | 4 / 109 | 137 (2 files) | 1,486 | 1 pi file, 2026-09-18 23:32–00:02 (1.5 MB; 73 turns; model `deepseek/deepseek-v4.1-flash`; first prompt "Chnage initiate improvements/bugs/make-windows-launcher-diagnostics-accurate") | Only the initiate step; non-Claude model, not in the price table |

Note: the trial's diff (section 1.7) uses a different range (`7e630ff63..212a00bf6`), so the two sets of sizes are not strictly comparable.

### 2.2 Four best-documented candidates: per session

Brief prices, Claude Code files (pi copies have the same tokens). Owner messages = user-role text records, which include the kit's launch prompts, so they overstate owner input.

**A. `change-measurement-report`** (kit's own measure report exists, see 2.3)

| Session (file id) | Start (UTC) | Wall / active (min) | Role | Model | Turns | Input | Cache-write | Cache-read | Output | $ brief | $ kit table (my calc; kit's own in brackets) | Owner msgs |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `af4fe146` (kit `01a22ea2`) | 11-30 22:46:04 | 0.6 / 0.6 | reviewer, review.planning | Opus | 5 | 10 | 32,969 | 94,345 | 4,037 | 1.06 | 0.26 | 1 |
| `c0020750` | 11-30 22:51:14 | 7.7 / 7.7 | executor, change.execute | Sonnet | 43 | 88 | 183,151 | 4,755,191 | 51,010 | 2.88 | 1.44 | 3 |
| `d5bf4828` (continuation) | 11-30 22:58:54 | 186.1 / 13.0 | executor | Sonnet | 41 | 56 | 188,624 | 2,279,268 | 11,255 | 1.56 | 0.81 | 3 |
| `284cb2ff` (kit `01a22f59`) | 12-01 02:05:53 | 2.7 / 2.7 | reviewer, review.delivery | Opus | 38 | 76 | 110,172 | 2,851,873 | 16,065 | 7.55 | 1.44 | 1 |
| `2c304c45` | 12-01 02:12:06 | 6.9 / 6.9 | executor | Sonnet | 47 | 96 | 118,447 | 4,403,876 | 21,501 | 2.09 | 0.95 | 2 |
| **Total (5 files)** | | **213.0 / 31.0** | | Opus 43 turns ($8.61); Sonnet 131 ($6.53) | **174** | **326** | **633,363** | **14,384,553** | **103,868** | **15.14** | **4.90** | **10** |

**B. `testing-standard`**

| Session | Start (UTC) | Wall / active (min) | Role | Model | Turns | Input | Cache-write | Cache-read | Output | $ brief | Owner msgs |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| `05e4414c` | 12-03 05:25:47 | 0.1 | change.write (fill) | Sonnet | 1 | 2 | 6,336 | 0 | 553 | 0.03 | 1 |
| `cea8976e` | 12-03 05:25:00 | 0.2 | change.write | Sonnet | 2 | 6 | 5,208 | 50,530 | 630 | 0.04 | 2 |
| `515a26da` | 12-03 03:07:56 | 4.2 | reviewer, review.planning | Opus | 27 | 54 | 128,341 | 2,418,079 | 26,753 | 8.04 | 1 |
| `835337ac` | 12-03 04:55:57 | 33.2 | executor, change.execute | Sonnet | 79 | 160 | 184,076 | 9,045,195 | 37,112 | 3.96 | 3 |
| `7e511425` | 12-03 05:29:12 | 1.0 | executor (1M context) | Sonnet | 38 | 32 | 41,217 | 941,456 | 3,414 | 0.49 | 2 |
| `621cd543` | 12-03 11:14:07 | 3.2 | reviewer, review.dispose | Fable | 15 | 30 | 172,141 | 1,279,037 | 18,799 | 6.56 | 1 |
| `e151e9c1` | 12-03 11:23:25 | 16.3 | executor | Sonnet | 36 | 74 | 91,086 | 2,542,318 | 13,041 | 1.30 | 2 |
| `3c7423cf` | 12-03 11:52:06 | 7.5 | executor | Sonnet | 13 | 28 | 36,171 | 549,404 | 2,733 | 0.34 | 2 |
| **Total (8 files)** | span 03:07:56 → 11:59:36 = **531.7 min** | **65.7** | Sonnet 169 ($6.17), Opus 27 ($8.04), Fable 15 ($6.56) | **211** | **386** | **664,576** | **16,826,019** | **103,035** | **20.76** | **14** |

**C. `guard-uncommitted-work-at-ticks`** (kit's measure report exists, see 2.3)

| Session (file id) | Start (UTC) | Wall / active (min) | Role | Model | Turns | Input | Cache-write | Cache-read | Output | $ brief | $ kit table (my calc; kit's own in brackets) | Owner msgs |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `f31c4e4e` (kit `01a22e18`) | 11-30 20:15:19 | 1.1 / 1.1 | reviewer, review.worker | Opus | 11 | 22 | 42,109 | 279,698 | 6,870 | 1.72 | 0.40 | 1 |
| `3b781706` (kit `3ca509af`) | 11-30 20:19:35 | 12.2 / 12.2 | executor, change.execute | Sonnet | 42 | 86 | 150,353 | 4,252,882 | 27,427 | 2.25 | 1.08 (kit 1.01) | 2 |
| `e730cd8a` (kit `01a22e28`) | 11-30 20:32:41 | 0.8 / 0.8 | reviewer, review.delivery | Opus | 7 | 14 | 51,278 | 208,445 | 5,182 | 1.66 | 0.40 | 1 |
| `3dfcfd0b` (kit `563a7699`) | 11-30 20:37:42 | 5.1 / 5.1 | executor | Sonnet | 28 | 58 | 64,980 | 1,507,824 | 9,047 | 0.83 | 0.40 | 2 |
| **Total (4 files)** | span 20:15:19 → 20:42:46 = 27.4 | **19.1** | Opus 18 turns ($3.39), Sonnet 70 ($3.08) | **88** | **180** | **308,720** | **6,248,849** | **48,526** | **6.47** | **2.28** | **6** |

Not in these four totals: the planner (kit `86862d18`, 111 requests, $6.17 at kit prices) and the completion worker (kit `b78c3226`, 15 requests, $0.24). Their files were not found locally.

**D. `review-and-readiness-read-facts`**

| Session | Start (UTC) | Wall / active (min) | Role | Model | Turns | Input | Cache-write | Cache-read | Output | $ brief | Owner msgs |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| `2f9bb8d6` | 12-01 23:35:21 | 4.6 / 4.6 | reviewer, review.planning | Fable | 16 | 32 | 140,107 | 1,366,138 | 27,872 | 6.77 | 1 |
| `59929469` | 12-01 23:47:40 | 15.6 / 15.6 | executor | Sonnet | 86 | 174 | 179,970 | 10,181,487 | 45,481 | 4.41 | 2 |
| `d814632d` | 12-02 00:05:11 | 3.9 / 3.9 | reviewer, review.dispose | Opus | 41 | 82 | 179,270 | 4,817,421 | 24,429 | 12.42 | 1 |
| `4547feb0` | 12-02 00:12:58 | 7.4 / 7.4 | executor | Sonnet | 20 | 42 | 62,093 | 1,131,345 | 6,188 | 0.67 | 2 |
| **Total (4 files)** | span 23:35:21 → 00:20:23 = 45.0 | **31.6** | Fable 16 ($6.77), Sonnet 106 ($5.08), Opus 41 ($12.42) | **163** | **330** | **561,440** | **17,496,391** | **103,970** | **24.27** | **6** |

Session counts: A = 5 files (kit: 5 sessions), B = 8 (pi: 7), C = 4 (kit: 6), D = 4. Each Claude file is one session. Pi merges a continuation into one file for `fast-state-commands`, so pi shows 3 files where Claude shows 4.

**Log files per candidate (Claude Code copy; bytes; file-modified time, local)**

| Candidate | Claude files (bytes, modified) | Pi files (bytes, modified) |
|---|---|---|
| `change-measurement-report` | `284cb2ff` 803,778 (12-01 02:08); `2c304c45` 957,112 (02:19); `af4fe146` 186,958 (11-30 22:46); `c0020750` 1,143,302 (22:58); `d5bf4828` 838,856 (12-01 02:05) | 4 files: 109,323 (22:46); 1,108,125 (02:05); 517,200 (02:08); 664,849 (02:19) |
| `testing-standard` | `05e4414c` 32,724 (05:25); `cea8976e` 165,461 (05:25); `515a26da` 875,416 (03:12); `835337ac` 1,373,517 (05:29); `7e511425` 436,835 (05:30); `621cd543` 1,176,985 (11:17); `e151e9c1` 716,319 (11:39); `3c7423cf` 438,424 (11:59) | 7 files: 484,514 (03:12); 903,381 (05:30); 91,224 (05:25); 17,448 (05:25); 835,285 (11:17); 433,073 (11:39); 293,363 (11:59) |
| `guard-uncommitted-work-at-ticks` | `f31c4e4e` 310,832 (11-30 20:16); `3b781706` 953,801 (20:31); `e730cd8a` 291,909 (20:33); `3dfcfd0b` 688,685 (20:42) | 4 files: 245,287 (20:16); 570,090 (20:31); 157,091 (20:33); 607,905 (20:42) |
| `review-and-readiness-read-facts` | `2f9bb8d6` 853,996 (12-01 23:39); `59929469` 1,262,534 (12-02 00:03); `d814632d` 1,207,163 (00:09); `4547feb0` 594,558 (00:20) | 4 files: 448,843 (23:39); 719,265 (00:03); 840,111 (00:09); 370,872 (00:20) |
| `fast-state-commands` (not in the four) | `34c4d1ad` 1,325,779 (12-01 21:57); `dfe30c0b` 984,746 (22:10); `d68c8486` 752,720 (19:08); `be884051` 496,208 (22:12) | 3 files: 484,521 (19:08); 1,191,203 (22:10); 348,058 (22:12) |

Missing for all four: the main planning session (the long planning run in the main checkout) and the completion session. `testing-standard` has two short `change.write` sessions (`05e4414c`, `cea8976e`, 1–2 turns each); the others have no planning session at all in the worktree folder.


### 2.3 The old kit's own cost measurements (quoted, with paths)

| Source | Quote |
|---|---|
| `openspec/changes/archive/2026-12-01-change-measurement-report/evidence/real-use-baseline.txt` | "change guard-uncommitted-work-at-ticks: 6 sessions" · "total: 212 requests · tokens in 460, out 114,655, cache read 21,754,758, cache write 728,154 · cost $8.63 · elapsed 1 h 10 min, active 46 min 13 s" · "owner involvement: 13 owner messages · 3 approval stops · 10 other questions" |
| `…/change-measurement-report/evidence/real-use-self.txt` | "change change-measurement-report: 5 sessions" · "total: 294 requests · tokens in 602, out 185,085, cache read 31,463,928, cache write 1,074,291 · cost $12.60 · elapsed 3 h 36 min, active 41 min 56 s" · "owner involvement: 3 owner messages · 7 approval stops" |
| same file, idea `action-framework` | "total, the idea and its changes: 473 requests … cost $20.43 … elapsed 4 h 52 min, active 1 h 8 min" |
| `…/change-measurement-report/ledger.md:691` | "cost: baseline about $12; report $11.02 estimated (-8%)" (prototype comparison) |
| `…/change-measurement-report/ledger.md:1359` | "cost: $11.82 against about $12 (−1.5%). Within 5%." |
| `openspec/changes/archive/2026-12-02-records-written-by-commands/ledger.md:1669` | "estimated cost $17.61 against $20.73, with planning and plan review cheaper; active time 2 h 33 min against 1 h 21 min" (records-written-by-commands vs review-and-readiness-read-facts; the $20.73 figure includes the planner and plan review of review-and-readiness-read-facts, which I did not locate; my four sessions for that change total $24.27 at brief prices) |
| `…/change-measurement-report/drafts/prices.yaml` (and `.openspec-kit/config/prices.yaml`) | Opus 4/20/0.20/5, Sonnet 2/10/0.10/2.50, Fable 8/40/0.20/10; header: "Assumes 5-minute cache writes" |
| `openspec/changes/archive/2026-11-15-test-rules/evidence/measurement/*` | Timing measurements of tests, not cost; not used |

Cross-check of the kit's report against my sessions: at the kit's price table, my per-session figures reproduce the kit's dollars for sessions I could match: `284cb2ff` = $1.44 (kit `01a22f59` $1.44); `af4fe146` = $0.26 (kit `01a22ea2` $0.26); `e730cd8a` = $0.40 (kit `01a22e28` $0.40); `f31c4e4e` = $0.40 (kit `01a22e18` $0.40); `3dfcfd0b` = $0.40 (kit `563a7699` $0.40). The one mismatch is `3b781706` ($1.08 mine, $1.01 kit): the kit records cache-write 124,770 against my 150,353 (inferred: TTL or dedupe).

---

## Method and caveats

**Trial, Part 1**
- Source choice: the pi log has 87 usage-bearing messages and the Claude Code log has 86 plus 2 zero-usage entries. The two agree token-for-token except for the one missing message in the Claude copy. Counted once.
- Phases come from the `govkit start` / `route` calls in the lead's tool calls, matched to timestamps. Route commits and times match the git log.
- Tool-result classes are by the command that produced each result. Chained commands fall into (d) unless every segment is a read. One start-like result (921 chars, a `follow-up add` that quotes "govkit start planning") was reclassified to (b). Estimates only.
- Kit trailers are read from `git log` on `main` and `records` (the change branch has been deleted). Route commits are the trailer sources. The trailer code is `action.mjs:304–313` (`usageTrailers`); `hand.mjs:279` takes the worker's usage with `usageOf`; `launch.mjs:173` (`usageOf`) reads Paseo's `LastUsage` (InputTokens, OutputTokens, CachedTokens). Inferred: `LastUsage` is a snapshot whose difference from a start snapshot does not always equal the sum of messages in the window, which would explain the non-matching trailers. I did not verify `LastUsage` semantics; the Paseo inspect output was not available.
- Cache-write is absent from the kit's usage line (`usage.mjs:20` writes model, `in`, `out`, `cached` only) and from `costOf` (`usage.mjs:27`). This is the main reason the kit's cost is about half of the measured cost.
- Cache TTL: the Claude Code records of the trial request `"promptCacheRequested": "1h"` and the usage objects carry `cache_creation.ephemeral_1h_input_tokens`. The price tables (both kits) assume 5-minute writes. If the 1-hour rate applies, cache-write cost would be higher than shown. I did not verify the 1-hour price.
- Active time uses a 10-minute cap on gaps between consecutive events, not the kit's own definition.
- The trial's worker 2 has no usage trailer: `22eacac66` has only `Govkit-Usage`. The hand directories (`.govkit/hand/`) no longer exist, so `hand.json` could not be read.
- Round 1 (worker 1) wrote the code (`inputs.mjs`, 17:49:21) and the first tests; round 2 changed one assertion in `complete.test.mjs` (edit at 17:55:32, result at 17:56:44) and its result failed "the result holds text before its first entry" (pi log line 154), so the lead copied the entry in and routed "delivered".

**Old kit, Part 2**
- Candidate sizes come from merge commits. Several changes have no merge commit (e.g., `decision-point-tests`, `placement-guide`, `kit-upgrade-and-release-bundle`, and the `archive/change/…` branches) and are not in the list. Three merged changes with small diffs (`dispatch-large-diff` 15 code lines, `closed-agents-stay-stopped` 86, `execution-guards-own-workers` 88) have no session file matched by name; I did not list them.
- Session attribution: sessions were matched by worktree folder (`.osgk-worktrees-<change>`), by the first user prompt ("Action:" text), and by the kit's own report where the file id matched. Planners and completion sessions run in the main checkout and mention many changes, so I could not attribute them reliably. Full-text grep for change names returned roughly 20–50 files per name, most of them unrelated sessions.
- Kit IDs are a mix: Paseo agent IDs (e.g., `3ca509af…` is `~/.paseo/agents/…/3ca509af….json`) and pi session IDs (e.g., `01a22e18…` is the suffix of a pi file name). Pi suffixes were matched directly. Other matches (e.g., `3ca509af` ↔ `3b781706`) rest on identical cache-read values, which I inferred.
- Owner messages: my counts are user-role text records, which include the kit's launch prompts, so they are not the owner's count. The kit's own figures count differently (guard: 13 owner messages including the planner; change-measurement: 3).
- Wall-clock: span and a 10-minute-cap active time. The kit's active times differ (guard: kit 46 min vs my 19.1 because the planner and completion are missing; change-measurement: kit 41 min 56 s vs my 31.0 because some executor segments of other targets are included in my files).
- Not checked: whether the `d5bf4828` continuation (186 min span, 13 min active) carries work from another target.

**Counts I could not verify**
- The old kit's planner and completion sessions for the four candidates (IDs listed in 2.2) were not found in the local logs.
- For the trial, the workers' own tool results (not the lead's) are not classified in Part 1.4.
