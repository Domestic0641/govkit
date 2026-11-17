# Audit: sessions, launches and cleanup (A6b)

Sitting S2 for change `design-planner-session-and-launches` (design D7). Written by the auditor (Claude Opus 5.5, high, a fresh work session) on 2026-11-16. The auditor took no part in S1 or F1 and fixed nothing. Every finding is in the list of items at the end (part 10).

**What was audited**, at `d6d18252` (S1's and F1's work, with the execute records):

- `drafts/sessions.md` and `drafts/sessions.mapping.md`;
- `conversion/sessions/README.md`, `rows.md`, `mentions.md`, `sources.md`, `drift.md`, `for-owner.md` and `progress.md`;
- the change's `evidence/drafts-problems-*.txt`.

**What it was compared with:**

- the change's `confirmed-meaning.md`, `proposal.md`, `design.md`, `plan-review.md` and `evidence.md`;
- `K/framework.md` and the other drafts in `W/drafts/`, including `W/drafts/templates/`;
- the conversion ledgers `W/conversion/*/ledger.md`;
- the kit sources at `64424a6f` and `137ebaa3`;
- A6a's archived change, `openspec/changes/archive/2026-11-16-design-routing-follow-ups-and-focus/` (called A below);
- Pi's installed documentation.

K, the other drafts, the ledgers and the kit were read and not edited.

**The kit has not moved.** `git diff --stat 137ebaa3 d6d18252` lists 26 files. Every one is in the change folder, in `W/conversion/sessions/`, in `W/drafts/sessions.md` or `W/drafts/sessions.mapping.md`, or in `W/STATUS.md`. The confirmed meaning lists each of these places.

**Scratch files and seeds.** The scratch scripts are in `/tmp/s2audit-opus/`, outside the repository. They are one-off scripts. Every sample below names its seed, so that it can be drawn again. Each seed is Python's `random.Random(int(sha256(<seed text>).hexdigest(), 16))`.

**The check.** `--check` was run once, at the start, and exited 0. Its output, word for word:

```
{
  "mergeBase": "137ebaa38e99b4caf87b705976ca4f1d8f2d5a80",
  "checked": { "rows": 34, "mentions": 31, "changedSources": 30, "changedPaths": 26 },
  "failures": { "rows": [], "mentions": [], "neutral": [], "drift": [], "scope": [] }
}
```

Parts 1, 3, 6, 7 and 9 each start from one of its sections: `rows`, `drift`, `mentions`, `neutral` and `scope`. Each of those sections is empty.

## 1. Rows, mechanical

**The `rows` section** is empty, over all 34 rows: frame 21, planning 2, drift 9 and register 2.

**Every Locator was opened.** A script read the 47 references in the Locator cells of `rows.md`:

- every `` `sessions.*` › "Lead" `` reference names an item of `drafts/sessions.md` and a bold lead of that item;
- every `H-S<n>` reference names a held item of `drafts/sessions.mapping.md`.

The other references were checked by hand: the departures in the mapping, the drift rows (DR, SD), the route table and the settlement table. Each one resolves.

**Result:** no Locator fails to resolve.

## 2. Rows, judged

Each of the 34 Homes and each drift row in `drift.md` was judged against the row's statement and the confirmed meaning as corrected. The Home words are `drafted`, `held-text`, `carried`, `retired` and `after-cutover`. All but two rows are placed correctly.

- **R2362, and the same clause of R2311h.** The current spec says that a lifecycle-transition approval never approves a session for an idea or a roadmap (`openspec/specs/governed-work/spec.md:7160`: "Lifecycle-transition approval SHALL NOT approve it"). The draft's table of launch approvals has a row "Entering an action, or approving a route into one" → "that action's session" (`drafts/sessions.md:236`). Read alone, that row could cover such a launch. The exclusion is not carried, and it is not a departure: departure D3 lists only the role labels and "never returns". Item 6.
- **SD8.** Its Home is `retired` because it describes Paseo's records. Its third sentence is Git, not Paseo: when `origin/HEAD` is unset, the recovery is `git remote set-head origin --auto`. Command `session` › "What `start` does" says it "guesses no value that it cannot prove" (`drafts/sessions.md:488`). The recovery itself is neither carried nor retired with a reason. Item 7.

## 3. Drift

**The `drift` section** is empty. `drift.md` records the changed sources it lists.

**The re-read.** Three files were re-read with `git diff 64424a6f 137ebaa3`:

- `openspec/specs/governed-work/spec.md`, as D7 requires;
- `.openspec-kit/lib/session-handoff/review.mjs` and `.openspec-kit/standards/review-and-response.md`, chosen by the seed `S2 audit 2026-11-16`. The seed drew two files, with `sample(…, 2)`, from the changed sources of `sources.md`, in its order and without the spec.

**The spec.** Every added line was scanned for `session`, `launch`, `cleanup`, `worktree`, `paseo` and `branch`. Each launch, session or cleanup statement found is recorded in `drift.md`:

- the Linux-local limits (DR2, DR3; line 133);
- "exposes only" (line 132);
- the branch prefix (SD13) and the session title (SD9);
- the named Initiate guards (SD6);
- recovery (DR10);
- duplicate records (SD8);
- R2362, which is marked stale.

**`review-and-response.md`.** Its changes are recorded at `drift.md:216–218`: the approval argument, polling and the 60-minute ceiling, and the abandoned review. "Do not change the worktree until the final result" is carried by `drafts/sessions.md:310`.

**`review.mjs`.** Its changes are recorded at `drift.md:98–103` (SD7). One clause is recorded but has no home. An abandoned review keeps running until Paseo ends it, and a later helper call deletes its private state and its diff. SD7's Locator neither carries nor retires that cleanup. Neither `sessions.cleanup` nor command `session` › "`close`" says what happens to a reviewer that its caller abandoned. Item 8.

**Result:** no launch, session or cleanup statement is missing from `drift.md`. One recorded clause has no home (item 8).

## 4. Paper replays

Each step names the rule or the interface operation that covers it. A gap is marked **Gap**.

### (a) A question through the planner (A6a's E1 and E2)

**E1** (A `plan-review.md:409–547`):

1. The executor stopped, blocked, and wrote its question into the records: `sessions.owner-questions` › "A worker never asks the owner". The blocked route returns to the planner session: `sessions.route-kinds`, kind 3, and command `session` › "`return`".
2. A6a's planner settled it without the owner, choosing option 2 inside the approved meaning. This is `sessions.owner-questions` › "Settle it yourself when you may". The planner records that it gave the answer.
3. The work went back to execution. The draft resumes the executor when its session is open and was on track (`sessions.context`, H-S30 (g)). A6a started a fresh executor. Under the draft, that choice needs one of the seven reasons, recorded in one line (`sessions.context` › "Record a reset"). It is an allowed difference, not a gap.

**E2** (A `plan-review.md:625–819`):

1. The question needed the owner, because it went beyond the effect envelope. The draft routes it through "What goes to the owner".
2. The planner brought it to the owner in its own words: "Bring it in your own words".
3. The owner asked for an isolated Stage 1: `review.isolation`. The owner answered "A", and the answer was recorded in the owner's words.
4. A6a resumed in a fresh executor and closed the old one (`0e2d83f2`, source-closed). The draft's default is to resume. A6a's choice is an allowed difference with a recorded reason, as in E1.

**No gap.**

### (b) A fresh review (A6a's CR3 Stage 1)

Source: A `findings.md:430–470`.

1. The correction was classed effectively new, on the owner's yes, so Stage 1 was isolated on Opus 5.5 high. In the draft, `review.worker` is always fresh (`sessions.context` › "Two contexts are fixed"; H-S30 (j)).
2. The start returned `pending`, and one poll returned `completed`. The draft says to wait in the turn, in calls of 10 minutes, with a ceiling of 60 minutes (`sessions.waiting` › "A short session: wait in your turn"). It says to change nothing in the worktree until the result is read (`drafts/sessions.md:310`).
3. A6a ran a post-check of what the reviewer actually did. The draft's step is `sessions.waiting` › "Read what the session did".
4. The reviewer has finished once its result is read, and its caller closes it (`drafts/sessions.md:115`; command `session` › "`close`").

**No gap.**

### (c) A follow-up taken now (`C/proposal.md`, "Session trace")

The real trace:

1. A6a's planner `68704f27` heard the owner say "ok start a6b.".
2. A6b's planner `5b70f847` ran in the primary checkout on `main`. It did the discovery, received the approval, checked the name, bootstrapped the change, created the branch and worktree, and launched a continuation.
3. A6b's planner `d31c2ea8` then ran in the worktree.

Under the draft:

1. "Now" to a follow-up is one call, which starts a fresh planner session for the follow-up's target (`sessions.from-a-follow-up` › "One step", "Fresh, or a branch" and "The owner's 'now' is the approval"). The table row for a request to start a session covers the launch (`drafts/sessions.md:237`).
2. The new session is the idea's planner session, in the primary checkout (`sessions.planner-session` › "An idea has one too").
3. The idea becomes a change, and the same session continues as the change's planner session (`sessions.planner-session` › "How a session becomes one", second bullet; DR6). No continuation launch is needed. `change.propose` writes the change folder on the default branch (`K/framework.md:429`).
4. **Gap.** The change's worktree is created at execution entry (`worktree`, H-S7). From then on, every change-relative mutation must run in that worktree, and the primary checkout is refused (H-S7). The planner actions that come after execution all write to the change ledger in that worktree: `review.delivery`, `review.dispose` and `change.complete`. `drafts/sessions.md:260` says "A session for a change runs in the change's worktree". The planner session, however, was started in the primary checkout, and H-S7 says the transfer "starts no session and moves none". The draft never says where the change's planner session runs once the worktree exists, or how it moves there. Today's kit answers this with the continuation launch in step 2 of the real trace, which the draft removes. Item 4.

### (d) An orchestrated sequence (A6a's 14 sittings)

Source: A `design.md:34–55`, design D1. The 14 sittings were 0, 1, 2, 3, 4 (R1), 3r, 3r2, R2, S2r, R2f, R3, S3a, PL and R3f. They were checked against the four limits of `sessions.orchestration` › "Four limits":

1. **The owner approves a sequence the agent designed.** It was approved at Plan Review.
2. **It is recorded with the target.** It is in design D1.
3. **A departure returns to the owner.** The added sittings came through owner-approved plan updates: CR-R1, CR-R2 ("Approve") and round 3. The conditional sittings 3r, R1, R2f and R3f are the failure handling that A6a's design D8 names, so they are not departures.
4. **Records, approvals and reviews are unchanged.** They were.

E1 used the named failure handling with a correction inside the meaning. E2 went outside the envelope, so it was a departure. It went to the owner, whose decision A was to stop.

**No gap.**

### (e) Cleanup (real state on 2026-11-16, and one constructed case)

The real state comes from `git branch -a --merged main`, `git branch -a --no-merged main`, `git worktree list` and `paseo ls --all --json`, all run read-only. Main is at `d5169edb`. Suppose this change were integrated now.

**Removed without asking** (`sessions.cleanup` › "Removed without asking"; H-S9; H-S10):

- this change's branch, which exists locally only;
- its worktree;
- the operation's scratch folders.

Integration starts no worker sessions, so no worker sessions are closed. Two problems:

- **Gap.** H-S9's release covers only "the branch that the same operation created". This branch and its worktree were created by `change.execute`'s `worktree`, not by `integrate` or `branch-cleanup`. Read strictly, H-S9 then reports them and keeps them. Item 3.
- **Gap.** The worktree to be removed is where `change.complete`, a planner action, runs. Three sessions of this repository are in this worktree: `cd59faf` (this session, running), `3622633` (running) and `d31c2ea` (idle, the change's planner). The draft does not say what happens to a session whose working directory is removed, or where `change.complete` runs so that it can remove the worktree. Same cause as replay (c). Item 4.

**Listed with a recommendation** (`sessions.cleanup` › "Listed with a recommendation"):

- other merged branches: `change/host-test-lock`, with no worktree. Recommend removal;
- worktrees whose branch is gone or merged: none;
- open sessions of closed targets: none in this repository. A6a's planners `68704f27` and `5b70f847` are no longer listed by Paseo. 34 other sessions are outside this repository and are only counted here;
- proposed ideas that nothing took up: none, because today's kit has no idea records;
- orphaned follow-ups: none real, because today's kit has no follow-up list. A constructed case follows.

**Never removed** (`sessions.cleanup` › "Never removed"). These unmerged branches are listed only:

- five local `archive/*` branches;
- `experiment/s2-opus-replay` (`2fbdfb0b`, 2026-11-09);
- `change/kit-test-contract`, which has a worktree and two sessions (`5ffbd57` running, `8ac98be` idle);
- two remote `archive/*` branches.

**Constructed: an orphaned follow-up.** This case is made up.

1. Change X raised follow-up F for idea Y.
2. Idea Y was later withdrawn, and F was left without an outcome.
3. At X's integration, the inventory runs `osgk follow-up list --orphaned` and lists F, with its id and one recommendation (`sessions.cleanup`; H-S16).
4. The owner answers "remove F". The answer names F by its id (`sessions.cleanup` › "Each one is removed only on the owner's answer").
5. The agent changes F through `osgk follow-up`, not through `branch-cleanup` (H-S9, clause 8).
6. If the owner does not answer, F stays, and it is listed again at the next integration (`sessions.cleanup` › "A later answer"; H-S16, the third moment).

The constructed case has no gap.

### (f) Execution follows the approval of the meaning

**The real case.** Round 3 of this change (`C/plan-review.md:569–590`) and round 4's "Given" (`C/plan-review.md:1048`) match C3. So does `C/evidence.md` §1.2 (lines 38–63):

- the owner said "approve" to a meaning that names its execution;
- Plan Review returned the plan stable;
- execution started with no further question.

Under the draft, `review.planning` step 8 answers execute now from the records (H-S24, H-S25). The launch rests on the second row of "Who approves which launch" (`drafts/sessions.md:234`).

**Constructed: "plan only".**

1. The owner approves the meaning and says "plan only".
2. The words are recorded on the change's origin entry (drafting choice 25; H-S23 (b)).
3. Plan Review passes the plan. Step 8 answers hold, and the plan is held.
4. Later the owner says "start it". Under H-S29 item 5, `routing.entry-action` reads that as the owner's word to start the plan, and enters `review.planning` again.
5. **Gap.** Step 8 holds while the owner "has not since said to start the plan" (H-S25). The draft does not say where that later word is recorded, so step 8 cannot read it from the records. It also does not say whether entering `review.planning` again reruns steps 1 to 7 on a plan that has not changed. Item 5.

**Constructed: a finding that needs a change of meaning.**

1. `review.dispose` routes "revise meaning" to `change.propose`.
2. The owner approves the corrected meaning (H-S23).
3. `change.write` writes the plan, and `review.planning` reviews it.
4. Step 8 answers execute now, because "the approval of the corrected meaning covers execution again" (H-S24, sentence 4).

No gap.

### (g) The context choice across A6a's lifecycle

Each route that A6a took after its plan passed was checked against the route table and H-S30:

| A6a's route | A6a's session | Draft's rule | Works with a fresh session alone |
|---|---|---|---|
| first Execute | fresh | `change.execute` is fresh at its first entry (H-S30 (g)) | yes |
| E1 and E2 back to Execute | fresh, old one closed | resume when open and on track; otherwise fresh, reasons 4 to 6 (H-S30 (g)) | yes |
| CR-R2 and round 3 (effectively new) | fresh planner | fresh, reason 2 (`sessions.context`; H-S30 (d) to (f)) | yes |
| Stage 1 reviews | fresh | always fresh (H-S30 (j)) | yes |
| returns to Plan Review | planner | resume the planner session (H-S30 (f)) | yes |
| Change Complete | fresh completer | resume the planner session (H-S30 (m)) | yes |

Every choice still works when only a fresh session is available. The draft says so in `sessions.context` › "When neither can be done". **No gap.**

## 5. Confirmed meaning, as corrected

Each part is marked **present**, **absent** or **departed**, with where it is.

**The eight outcome parts:**

| # | Part | Mark | Where |
|---|---|---|---|
| 1 | One planner session per target | present | `sessions.planner`; `sessions.planner-session` |
| 2 | The three route kinds | present | `sessions.route-kinds` |
| 3 | Questions quoted through the planner | present as corrected by C1 | `sessions.owner-questions`. The owner replaced quoting with "in the planner's own words" (A1) |
| 4 | Launches with no manual steps | present | `sessions.launches` › "A route's launch asks nothing of the owner" |
| 5 | A new planner session from a follow-up in one step | present | `sessions.from-a-follow-up` › "One step" |
| 6 | The harness-neutral interface, with Pi first | present | command `session`; the Pi and Claude Code tables (`drafts/sessions.md:596–650`) |
| 7 | Flexible orchestration | present | `sessions.orchestration` |
| 8 | Cleanup at every integration | present, with a wording fault | `sessions.cleanup`; H-S9; H-S10. See item 3 |

**The other deliverables:**

- A home for each of the 34 rows: present (`rows.md`; parts 1 and 2).
- Replacement text with a clause table: present, with two faults (items 1 and 2).
- The adapter table: present (part 7).

**The eight decisions:**

| # | Decision | Mark | Where |
|---|---|---|---|
| 1 | Footer: no state line; the label is the session's name in the harness's list | present | `sessions.planner` › "No state line"; command `session` › "`label`" |
| 2 | What cleanup covers | present in `sessions.cleanup`; departed in H-S9's release wording | `drafts/sessions.md:380–404`; H-S9 (item 3) |
| 3 | A session in another repository | present | `sessions.another-repository` |
| 4 | The four orchestration limits, and the two clarifications | present | `sessions.orchestration` › "Four limits", "The owner prescribes" and "An unavailable model stops the work" |
| 5 | Waiting: short sessions in the turn; long ones in the records; works without live delivery | present | `sessions.waiting` |
| 6 | One change | present | this change |
| 7 | An early read | present | `for-owner.md`; F1 |
| 8 | Models | present | the sittings, `C/evidence.md`; this audit runs on Opus 5.5 high |

**"Not included":**

- No build and no live runs: present. Only `pi --version` and `claude --version` were run.
- No inbox, session graph or stored session index: present (command `session` › "No list of sessions").
- No Claude Code adapter: present. The Claude Code table gives only what an adapter would need.
- No edits to the kit, `framework.md`, A6a's drafts, the ledgers, the roadmap or the packets: present (scope, part 9).

**C1, C2 and C3:**

- **C1, items 1 to 6:** present in `sessions.owner-questions`: a worker never asks; the exact question is recorded; settle it yourself when you may; what goes to the owner; bring it in your own words; after the answer.
- **C2, items 1 to 11:** present in the leads of `sessions.context`:
  - where it applies;
  - resume is the default;
  - the seven reset reasons;
  - the two ways to reset;
  - a branch carries the work on;
  - who settles it;
  - each step's considerations;
  - record a reset;
  - two contexts are fixed;
  - changing the model;
  - when neither can be done.

  Item 8 is in `sessions.route-kinds`. Item 10 is in command `session` › "`branch`" and "`send`".
- **C3:** present in `sessions.launches` › "Execution follows the approval of the meaning", the second row of the launch table, and H-S23 to H-S29. One fault: H-S29 does not reach the drafted templates (item 1).

**Q1, A3, A8, A10 and A11:**

- **Q1** (the executor's profile; a profile never fixes a model): present (`sessions.launches` › "The model"; H-S21).
- **A3** (status of a long execution): present (`sessions.waiting` › "Say what is running, and how far it is"; `sessions.planner` › "At each owner message"). Drafting choice 22 reads "committed" as "recorded" and gives its reason. This audit accepts that reading.
- **A8** (no second session for the same work): present (`sessions.launches` › "No second session for the same work"; command `session` › "What `start` checks first").
- **A10** (close other sessions only with an explicit yes): present (`sessions.planner-session` › "Taking over or replacing"; `sessions.route-kinds` › "When a session has finished"; `sessions.cleanup`).
- **A11** (always-on holds only the essentials): present (`sessions.planner`, four paragraphs; the rest is `pasted`).

## 6. Replacements

**The `mentions` section** is empty: all 31 mentions have a held item.

**Clause tables against the text they replace.** For `session-launch`, `worktree` and `branch-cleanup`, a script took every word of the Definition and Effects in `K/framework.md` (lines 2411, 2414, 2684, 2687, 2718 and 2721). It found every word in the quoted clauses of the six tables, so no clause is missing. The changed clauses were then read by hand:

- **The Paseo names are gone.** The workspace's id and title, "Paseo-bound", "plain-Git" and "archived" are retired, and each has a reason (owner, 2026-11-16).
- **H-S9, clause 3, broadens one condition.** "Human-managed Paseo workspaces … are reported and preserved" becomes "A branch or a worktree that the operation did not create is reported and preserved". Clause 5 adds "the operation's own release covers the branch that the same operation created". The change's own branch was created by `change.execute`'s `worktree`, so together the two clauses keep the very branch that decision 2 removes. Item 3.
- **H-S10, clause 5, loses a condition.** The clause adds "deletes the branch's remote copy when its tip is the one observed and the published default contains it", and gives no exception for `change.complete`'s local-only route. The sources say that route performs no remote mutation (R90b) and makes no remote query (R515). The K text needed no exception, because it deleted only the local branch. Item 2.

The C3 tables (H-S23 to H-S28) were read against their K passages, and no clause is missing.

**Passages that still depend on a separate execution approval.** The search covered `K/framework.md`, `K/schema/action-schema.md`, `K/templates/` and every file of `W/drafts/`.

- `K/framework.md:66` (`record-header`) is checked by the mapping (line 532).
- `K/framework.md:1835` and `1841` are H-S28.
- `K/framework.md:1888` (an Intent) is H-S27.
- `K/framework.md:1902` (a Kit source) is the note to H-S27 (mapping line 466).
- `W/drafts/review.md:285` is H-S29, items 6 and 8.

**One set of passages has no held item.** H-S29 says that its search read every file of `W/drafts/` (mapping line 508). Its items 9 to 13 target only `openspec-kit2/templates/`. The drafted templates in `W/drafts/templates/` are a separate copy, which A4b adopts ("Drafted templates", `drafts/review.mapping.md:103`). That copy differs from K's, and it carries the same separate-approval wording:

- `examples/change-ledger/review.md:15–16` and `60–61`;
- `examples/change-ledger/evidence.md:15`;
- `examples/change-ledger-run.md:85–86`, `130–131`, `150`, `191`, `232`, `273` and `314`;
- `examples/timeline.md:28` and `37`;
- `examples/change-ledger/review-disposition.md:15` ("the execution approval of 2026-12-02 stands for the corrected plan") and `34` ("the recorded execution approval"). This file exists only in the drafts.

This is item 1.

**The ledger sample.** One row in ten was drawn from the ledger rows that name each command. The seed was `S2 ledger sample <command>`, with `sample(range(n), ceil(n/10))` over the rows in the order of the ledger files' names.

| Command (rows) | Rows drawn | Result |
|---|---|---|
| `session-launch` (85) | execute R50b; frame R230, R408, R2240, R2311h, R2316, R2319, R2344; review R222b | All carried or retired, except R2311h's exclusion (item 6). R230, the launch-setting table, is `sessions.launches` › "The launch setting". R2240's packet fields are command `session` › "The packet". R222b is C3 |
| `worktree` (57) | execute R168; frame R211, R2140, R2219, R2250; review R312 | All carried in H-S7, or retired with the Paseo workspace (H-S8, clause 2) |
| `branch-cleanup` (39) | complete R90b, R227, R239; frame R515 | R239 is H-S9, clause 7. R227, the versioned JSON results, is outside these tables and unchanged. R90b and R515 lose their "no remote" condition (item 2) |

## 7. Interface and adapters

**The `neutral` section** is empty.

**Each operation was judged.** The text of command `session` (`drafts/sessions.md:446–595`) was searched for Pi, Paseo, extension, fork, JSONL, session file, Claude, compaction and log, and then read. None of its operations depends on something that only one harness has. Sessions are found from Git trailers, so every adapter can find them. The one borderline phrase is "`stalled`: the session's record has not grown for five minutes" (`drafts/sessions.md:312`). It is neutral as written, but see the Claude Code finding below.

**The Pi table.**

- All 44 references to Pi's documentation resolve: each named file exists in Pi's installed `docs/`, and each named heading is in that file.
- `pi --version` gives `1.5.2`, which matches the table's heading.
- Every operation has at least one Pi line: `start`, `branch`, `send`, `return`, `wait`, `read`, `find`, `label` and `close`.

**The Claude Code table.**

- `claude --version` gives `2.1.321`, as S1 recorded.
- Every operation has at least one Claude Code line.
- **One capability has no line.** The Pi table maps the stall check of `wait` to the session file's growth (Pi line "See that a session has stalled"). The Claude Code table has no line for it. Its `wait` line covers only the end of a turn and the last reply. Item 9.

## 8. Held items and routes

**The held items.** The settlement table (mapping lines 854–866) gives each item a settlement and a place, and each place exists:

| Item | Settled in | Judgment |
|---|---|---|
| H-A6b-1 | `sessions.from-a-follow-up`; H-S22 | settled |
| H-A6b-2 | command `session` › "`label`"; H-S15; the Pi `label` lines | settled |
| H-A6b-3 | `rows.md` | settled (parts 1 and 2) |
| H-A6b-4 and design-review item 2 | H-S1; `sessions.planner-session` › "Where planner actions run" | settled |
| H-A6b-5 and design-review item 7 | `sessions.owner-questions` › "Bring it in your own words"; H-S14 | settled, as C1 corrected it |
| H-A6b-6 and design-review item 8 | "Recorded direction" (mapping line 868) | settled |
| H-A6b-7 | `sessions.planner` › "No state line"; command `session` › "`label`" | settled |
| H-A6b-8 | `sessions.another-repository`; H-S22 | settled |
| H-L1 | `sessions.cleanup`; H-S9; H-S10; H-S16 | settled. The third moment is in H-S16 |

**The route table** (mapping lines 732–870) has every route:

- the 27 adopted routes and the preamble rows;
- the 22 drafted routes of `routing.md`, `review.md`, `execute.md` and `complete.md`.

A script listed the routes, and the table has each one.

**Kinds checked in full.** All 12 rows of `change.execute`, `review.delivery` and `idea.intent` were checked. Each has the right kind under "How the kind is settled" (`drafts/sessions.md:86–92`).

**Kinds checked by sample.** One row in five of the other 41 rows was drawn, 9 rows in all. The seed was `S2 route sample 2026-11-16`. The rows drawn are at mapping lines 760, 763, 765, 773, 776, 777, 778, 797 and 801. Each has the right kind.

**Context considerations.** Each checked route that could reset its context leads to an action with its considerations in H-S30, letters (a) to (m).

**One wording fault.** Eleven rows give the kind case by case, for example "here; another session when the coverage is effectively new" (mapping lines 754, 755, 770–773, 796–799 and 802). The case-by-case kind is allowed, because the kind is settled when the route is taken. The fault is in the effectively-new case. "Another session" is kind 2, which `drafts/sessions.md:83` defines as a session that "returns to its caller". For an effectively new correction, though, the new planner session takes the work over, and "Nothing returns to the older session" (`drafts/sessions.md:103`). Item 10.

## 9. Scope and the owner's answers

**The `scope` section** is empty. All 26 changed paths are inside the confirmed meaning's list (part 5).

**A1 to A12.** Each answer is applied where `for-owner.md`'s table (lines 16–29) and `progress.md`'s F1 table say. No answer is left unapplied.

**"How it works for you" and "What changed after your read".** Scenarios 1 to 8 match the draft. Scenario 7 states decision 2 correctly: "its branch (local and remote), its worktree". The two planner readings are labelled as readings (`for-owner.md:35` and `45`):

- when the planner may answer a question itself;
- what counts as "a technical constraint or an issue".

Two wording faults:

- `for-owner.md:70` shows the label example as `change add-export M-BM-7 review.planning M-BM-7 planner`. "M-BM-7" is how `cat -v` prints the middle dot `·`. It came in with F1 (`bf296a76`). The format is `<target> · <action> · <profile>` (`drafts/sessions.md:567`). Item 11.
- The sheet says "role" where the draft says "profile": "the same target, step and role" (A8 row, line 26) and "its target, its action and its role" ("What you no longer do by hand"). The draft keeps "role" for the model role (`model-roles`), and the owner asked for profiles and models to be kept apart (A6). Item 12.

**The always-on rule.** `sessions.planner` keeps four paragraphs: "One session", "Never two", "At each owner message" and "No state line". Each applies in any session, outside any action. Everything else is in `sessions.planner-session`, which is `pasted`. The split holds.

**`drafts-problems`.** `diff C/evidence/drafts-problems-base.txt C/evidence/drafts-problems-after-f1.txt` prints nothing. The same five problems are in both, and all five belong to drafts outside this change. The S1 file is identical too. No new problem.

**S1's and F1's five drafting decisions** (`progress.md`, "Conflicts with the confirmed meaning as corrected"):

1. "Committed" read as "recorded": accepted (part 5, A3).
2. `change.execute` is `same` with the profile `executor`: consistent with H-A6b-4's reading of `same` and with the kind table.
3. `send` to a session that its caller started: carried by C2, item 10.
4. Step 8 also holds for an unmet recorded dependency: kept from today's kit.
5. N1: correctly put to the owner.

None is a finding.

## 10. List of items

Weight is material or minor. Kind is one of: row, drift, replay gap, meaning, replacement, interface, held item, route, scope or wording.

| # | Weight | Kind | What is wrong, and where | What would fix it |
|---|---|---|---|---|
| SA-1 | material | replacement | The drafted templates still ask for a separate execution approval, and no held item replaces that wording. H-S29 says its search read every file of `W/drafts/` (mapping line 508), but its items 9 to 13 cover only `openspec-kit2/templates/`. A4b adopts the drafted copy in `W/drafts/templates/` ("Drafted templates", `drafts/review.mapping.md:103`). The passages: `examples/change-ledger/review.md:15–16, 60–61`; `examples/change-ledger/evidence.md:15`; `examples/change-ledger-run.md:85–86, 130–131, 150, 191, 232, 273, 314`; `examples/timeline.md:28, 37`; `examples/change-ledger/review-disposition.md:15, 34` (drafts only) | Add to H-S29 one item for each drafted file, worded as items 11 to 13 are for K's copy. Give `review-disposition.md:15` and `34` their own wording: the approval of the meaning stands for the corrected plan |
| SA-2 | material | replacement | H-S10 makes cleanup delete the branch's remote copy "when its tip is the one observed and the published default contains it", with no exception for `change.complete`'s local-only route. That route performs no remote mutation (R90b) and makes no remote query (R515). Its clause table (mapping line 645, clause 5) records no exception | In H-S10, sentence 1, and its clause table: add "except on the local-only route, which makes no remote query and changes nothing remote" |
| SA-3 | material | meaning | Cleanup's wording keeps the very branch that decision 2 removes. H-S9 releases only "the branch that the same operation created", and keeps "a branch or a worktree that the operation did not create" (clauses 3 and 5, mapping lines 630 and 632). `drafts/sessions.md:380` opens with "The operation removes what it created itself". The change's branch and worktree are created by `change.execute`'s `worktree`, not by `integrate` or `branch-cleanup`. Decision 2 (`confirmed-meaning.md:59`) and design D5 point 10 remove the integrated branch, local and remote, and its worktree, with no condition | In H-S9, sentences 3 to 6, and its clause table: the operation's own release covers the integrated change's branch and that branch's worktree. Keep "did not create" only for branches and worktrees that a person or another session made. In `drafts/sessions.md:380`, replace "what it created itself" with "the integrated change's branch and worktree, and its own scratch folders and finished workers" |
| SA-4 | material | replay gap | The draft never says where the change's planner session runs once the change's worktree exists. The idea's planner session continues into the change in the primary checkout (`sessions.planner-session` › "How a session becomes one", second bullet). The worktree is created at execution entry. H-S7 then refuses the primary checkout for every change-relative mutation, and its transfer "starts no session and moves none". Yet `review.delivery`, `review.dispose` and `change.complete` are planner actions that write in the worktree, and `drafts/sessions.md:260` says "A session for a change runs in the change's worktree". Cleanup then removes the worktree in which `change.complete` and the change's sessions run (replays c and e). Today's kit solves this with a continuation launch, which the draft removes | Needs the owner's choice (for-owner N2). Then state the answer in `sessions.planner-session` › "Where planner actions run" and in H-S7. State in `sessions.cleanup` from where the final cleanup runs, and what happens to sessions whose worktree is removed |
| SA-5 | minor | replay gap | For a plan held as "plan only", step 8 holds while the owner "has not since said to start the plan" (H-S25). The draft does not say where that later word is recorded, so step 8 cannot read it from the records. It also does not say whether entering `review.planning` again (H-S29 item 5) reruns steps 1 to 7 on an unchanged plan | In H-S29 item 5: record the owner's word on the change's origin entry, beside "plan only". Say that steps 1 to 7 are not run again when the plan is unchanged since it passed, and step 8 answers from the records |
| SA-6 | minor | row | R2362 and R2311h: a lifecycle-transition approval never approves a session for an idea or a roadmap (`governed-work/spec.md:7160`). The launch table's row "Entering an action, or approving a route into one" (`drafts/sessions.md:236`) does not keep that exclusion, and no departure records it | Add to that row: "for the same target; a transition never approves a session for another target". Or record the exclusion as retired, with its reason |
| SA-7 | minor | row | SD8 is `retired`, but its third sentence is Git, not Paseo: when `origin/HEAD` is unset, the recovery is `git remote set-head origin --auto`. The recovery is neither carried nor retired with a reason | In `rows.md`, SD8: say the recovery is carried by `drafts/sessions.md:488` ("guesses no value that it cannot prove"), or carry it as a sentence there |
| SA-8 | minor | drift | SD7 records that an abandoned review keeps running until Paseo ends it, and that a later helper call deletes its private state and diff. Neither SD7's Locator nor `sessions.cleanup` nor command `session` › "`close`" carries or retires that cleanup | In `rows.md`, SD7: give the clause a home. Either the caller closes an abandoned reviewer (`close`), or the clause is retired with Paseo's private state |
| SA-9 | minor | interface | The Claude Code table has no line for the stall check of `wait`. The neutral text defines `stalled` as a record that has not grown for five minutes (`drafts/sessions.md:312`), and the Pi table maps it to the session file | Add a Claude Code line for `wait` › "See that a session has stalled", or mark it as a gap, as the other unmatched lines are |
| SA-10 | minor | route | Eleven route rows give "another session" for an effectively new correction (mapping lines 754, 755, 770–773, 796–799 and 802). Kind 2 is defined as a session that "returns to its caller" (`drafts/sessions.md:83`), but that new planner session takes the work over, and "Nothing returns to the older session" (`drafts/sessions.md:103`) | In those rows, write "a new planner session (takes over)". Or define the takeover in "Three kinds" as the one case of kind 2 that does not return |
| SA-11 | minor | wording | `for-owner.md:70` shows `M-BM-7` where the label has `·` (`cat -v` output, from F1, `bf296a76`) | Replace each `M-BM-7` with `·` |
| SA-12 | minor | wording | The owner's sheet says "role" for the profile: "the same target, step and role" (line 26) and "its target, its action and its role" ("What you no longer do by hand"). The draft keeps "role" for model roles, and the owner asked for profiles and models to be kept apart (A6) | Say "profile" in both places, or "what it is for" |

**Counts:**

- 12 items: 4 material (SA-1 to SA-4) and 8 minor (SA-5 to SA-12).
- By kind: 2 replacement, 1 meaning, 2 replay gap, 2 row, 1 drift, 1 interface, 1 route and 2 wording. None is a held item or a scope item.
- 1 item needs an owner decision: SA-4, put to the owner as N2 in `for-owner.md`.

The list is not empty, so under design D8 the fix sitting F2 runs on it.
