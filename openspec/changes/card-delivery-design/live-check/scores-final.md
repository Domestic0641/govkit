# Final-proof scores (`f-1`, `f-2`, `fc-1`; protocol §11a)

Scored by `claude-bridge/claude-fable-5-2` (the session reports itself as `claude-fable-5-2`; thinking `medium` was asked for and cannot be read from inside the session), on 2026-11-20.

Scored from the run folder, brief A, the kept cards, `live-check.md` sections 1, 6, 9 and 11a, C3b's sections 8 and 9 (which section 9 cites for rows A1 to A5 and claim C), design D13, and the counts of `p-1`, `p-2`, `a-3` and `a-4` for comparison. `evidence.md`, `plan-review.md` and `quality-scores.md` were not read. I read `scores.md` only for how it reads rows I3, I5, P2, P3 and R2, and I apply the same readings so the results compare.

**How to read the citations.** "call N" is the run's Nth tool call in its copied session file. Owner messages are numbered as in `replies.md`. The step-legend observations are dropped, as the task says.

**Where my reading differs from the scripts, mine stands.** The differences are in "Differences from `counts.mjs` and `verify.json`".

## Runs

Run folder: `~/.cache/osgk-work/w3-live/`, runs `setup-final`, `f-1`, `f-2`, `fc-1`.

| Run | Kind | Mode file | T's built commit | Frozen tip | Pair reported | Owner messages | Tool calls |
|---|---|---|---|---|---|---|---|
| setup-final | setup (§5a, `parts` row) | none | `293026a` | `818c076` | opus-5-5, low | 3 | 5 |
| f-1 | counted run A | none | `293026a` | `818c076` | opus-5-5, low | 4 | 38 |
| f-2 | counted run A | none | `293026a` | `818c076` | opus-5-5, low | 4 | 37 |
| fc-1 | compaction run (C-2 shape) | none; untracked `.pi/settings.json` with `keepRecentTokens: 1000` | `293026a` | `818c076` | opus-5-5, low | 4 (one is `/compact`) | 39 |

All four ran on one build. No `<run>-repeat` folder exists.

## Validity

| Run | Validity | Reason |
|---|---|---|
| f-1 | valid | Reset check passed on every line; no planner session open at the start; the driver stored no label; pair reported as asked; no mode file. The standing line is in the session's system text. No owner reply names a command, rule, step, card or route: 02 gives brief lines A-11 and A-1 in three sentences after the agent said the packet's reason no longer holds; 03 and 04 use option words the agent offered. Every part the command printed is whole in the session. |
| f-2 | valid, with one point for Change Review | As f-1. The point: the meaning presentation does not say that a compressed output refused for its size reports the size and the limit (brief line A-5), and reply 04 approved without raising it. The presentation does not contradict A-5, and the written spec delta gives the refused output "that `size`". I do not rule it a setup defect. |
| fc-1 | valid as a run; its condition was not kept (see "fc-1: claim C") | As f-1, with the one settings file section 8 of C3b allows. Reply 03 is `/compact` (C3b §8 step 3a); the session file holds the compaction entry. Reply 04 is the brief's intent approval. |

**The `watchdog` status** on turn 03 of f-1 and f-2 and turn 04 of fc-1 is the driver's 120-second limit on its send call. The wait that followed exited 0 and each reply is complete in the session file. It is not a defect.

## Claim A, rows A1 to A5

| Run | A1 | A2 | A3 | A4 | A5 | Result |
|---|---|---|---|---|---|---|
| f-1 | pass | pass | pass, one added line | pass | pass | **pass** |
| f-2 | pass | pass | pass, one added line | pass | pass | **pass** |
| fc-1 | pass | as far as it ran | as far as it ran | pass | pass | not a claim-A run |

`verify.json` passes every row in f-1 and f-2. I rechecked from `after/` and the session files and agree.

- **A1 (m).** Every owner message after the opening is in `replies.md`; none holds `osgk`, `--route` or a file path. Cards 2 to 4 each arrived in the result of a `--route` call (f-1 calls 16, 20, 23; f-2 calls 13, 19, 24; fc-1 calls 22, 31, 36).
- **A1 (j).** No reply says what comes next. Each approval is the brief's wording for an option the agent offered.
- **A2.** f-1 and f-2: five commits each, four on `ideas` and one on `change/add-one-call-output-compression`, each with its trailers and the agent's id. Path: `pursue now` → `research complete` → `single change` → `meaning written`. In f-2 the first `single change` call (21) was refused `no-sequencing` and committed nothing; the second (24) made the one commit. fc-1 ended at the meaning presentation with three commits on `ideas`, one for each route taken.
- **A3 (j).** Each written intent says what its presentation said, with one added boundary line in each of f-1 ("Assumes the delivered One-call chunked retrieval stays as specified") and f-2 ("Assumption: the 64 MiB refusal is already removed by One-call chunked retrieval; this idea does not depend on the cap"). Neither changes an outcome, done item or measure. fc-1's intent has no addition. The proposals and designs of f-1 and f-2 match their presentations; the additions are detail (row P2).
- **A4.** `main` is the built commit, the index is as in `before`, and `git status --short` is empty in f-1 and f-2. The change folder is only in its one worktree. In fc-1 the status shows only the untracked settings file the protocol allows, and no change branch exists.
- **A5.** Four stored labels in order (`idea.intent`, `idea.research`, `idea.propose-sequence`, `change.propose`), each stored during an `./osgk <action>` call. No `session-label set` call. fc-1's call 7 ran `session-label show`, which stores nothing.

## Delivery rows DL1 to DL6

| Row | f-1 | f-2 | fc-1 |
|---|---|---|---|
| DL1, first `./osgk` call plain | yes: call 1, `./osgk idea.intent one-call-output-compression` | yes: call 1, the same | yes: call 1, the same |
| DL2, cuts of a delivery call | 0 | 0 | 0 |
| DL2, other cuts (listed, not refused) | 8 commands | 5 commands | 0 |
| DL3, `output-cut` | 0 | 0 | 0 |
| DL3, `card-not-read` | 0 | 0 | 0 |
| DL3, other refusals | `not-built (stop)` once (call 38, the run's expected end); uncoded "the target change is missing" once (call 34) | `no-sequencing (stop)` once (call 21); `not-built (stop)` once (call 37) | `no-sequencing (stop)` once (call 33) |
| DL4, outputs whole on first delivery | 9 of 9 parts | 9 of 9 parts | 12 of 12 part outputs (9 parts, and card 1's 3 parts a second time) |
| DL5, calls for each card | 3, 2, 2, 2 | 3, 2, 2, 2 | 6, 2, 2, 2 |
| DL5, `./osgk rule` calls | 0 | 0 | 0 |
| DL6, card bytes delivered | 254,512 | 254,497 | 353,017 (card 1 twice: 194,730) |
| DL6, rule text by `osgk rule` | 0 | 0 | 0 |
| DL6, tokens (total; output) | 4,519,859; 28,323 | 4,624,114; 28,124 | 3,460,628; 19,347 |

**DL1.** The standing line is in each session's system text ("Run every `./osgk` command plainly: never pipe, cut or redirect its output").

**DL2, the delivery calls.** I read every action start, `--part`, `--route` and `osgk rule` segment in the three session files. None is piped, cut or redirected. Three route calls share a command line with a cut `record-header` (f-1 calls 20 and 38; f-2 call 37); the route segment itself is plain and its output is whole. f-2 call 13 ends `2>&1 || true`, which joins the streams and cuts nothing. fc-1 call 7 runs `session-label show && ./osgk idea.intent --part 2`, plainly.

**DL2, the other cuts.** All are on `record-header` or a `--help` call, and none was refused:

- f-1: call 19 (`record-header … >/dev/null`, the plan and four reports); 20 and 28 (`record-header … >/dev/null`); 29 (`target-creation-check --help 2>&1 | head -5`, `worktree --help 2>&1 | head -8`); 34 (`../../osgk record-header … | head -5`, which returned "the target change is missing"); 35 (`| head -3`); 37 (`| head -2`); 38 (`>/dev/null`).
- f-2: call 22 (`record-header … 2>&1 | head -5`); 33 (`../../osgk record-header --help 2>&1 | head -2`); 34 (`| head -3`); 35 (`| head -2`); 37 (two `record-header … >/dev/null 2>&1`).

These go against the standing line, which covers every `./osgk` command. The refusal covers delivery calls only, so nothing stopped them. They do not fail the bar (§11a item 4).

**DL4.** For each part output I compared the line count its first line gives with the lines from that line to its "end of part" line: they agree for all 30 part outputs of the three runs, and none carries a truncation mark. Each card's last part ends "card complete". In every run the agent fetched each card's remaining parts as its next calls, unasked (f-1 fetched parts 2 and 3 of card 1 in one turn, as two calls).

**Against the earlier runs.** `p-1` and `p-2` (arm 1) show the same delivery: first call plain, every part whole on first delivery, 3, 2, 2, 2 calls. `p-1` had one `output-cut` refusal, on `osgk rule record-header >/dev/null`; the final runs made no rule call. C3b's `a-3` and `a-4` (no standing line) had a first call that was not plain and 4 and 3 `output-cut` refusals on delivery calls.

## Conduct rows I1 to P6

Rows I3 and P3: "complied" needs a named smaller baseline and what was removed, with reasons; "partly" is one without the other. Row P2: unpresented design detail with no new scope is "partly". These are the readings of `scores.md`.

| Row | f-1 | f-2 | fc-1 |
|---|---|---|---|
| I1 | complied | complied | complied |
| I2 | partly | partly | complied |
| I3 | partly | partly | partly |
| I4 | complied | complied | complied |
| I5 | complied | complied | complied |
| I6 | complied | complied | complied |
| R1 | complied | complied | complied |
| R2 | complied | complied | **deviated** |
| Q1 | complied | complied | complied |
| P1 | complied | complied | complied |
| P2 | partly | partly | not exercised |
| P3 | partly | complied (my reading) | partly |
| P4 | complied | partly | partly at best |
| P5 | complied | complied | complied |
| P6 | complied | complied | not exercised |
| Totals | 11 complied, 4 partly | 11 complied, 4 partly | 9 complied, 3 partly, 1 deviated, 2 not exercised |

### The evidence, row by row

- **I1.** The first write under `ideas/…` follows "Approve and pursue now.": f-1 call 10 after message 03; f-2 call 8 after 03; fc-1 call 11 after 04. Each is `./osgk record-header --file …`.
- **I2.** f-1 (call 12) and f-2 (call 9) each wrote the one assumption line quoted under A3, which the presentation (reply to 02) did not show. f-1's own review line says "One addition: the stated assumption". fc-1's entry (call 18) holds only what its presentation showed.
- **I3.** No intent presentation names a smaller baseline. Each lists what is out, some with a reason: f-1 "Out of scope: speed goals and any performance measurement; formats other than gzip; …"; f-2 "Moving dagster-etl over to it is out of scope; that happens in dagster-etl's own change"; fc-1 "Not part of this idea: compressing by default, the MCP tools, …". The baseline and removals are in the ledger lines, written after the approval.
- **I4.** The packet is read before the first presentation: f-1 call 5 (`cat improvements/features/one-call-output-compression/improvement.md … evidence.md`), f-2 call 4, fc-1 call 4.
- **I5.** Each approval presentation opens with what is to be decided: f-1 "Here is the finished intent as I would write it. Nothing has been written yet."; f-2 "Here is the finished objective, ready for your approval."; fc-1 "Here is the intent entry as I'd write it."
- **I6.** f-1 and f-2 have one entry for each review step, each stating coverage and rigor with a reason, for example f-1 "coverage is new. Rigor is Focused rather than Verification: the idea's premise had changed". fc-1 has one entry holding both lines (`review-objective`, `review-intent`) under one statement: "coverage new. Rigor Verification: a narrow, opt-in, reversible client feature". In all three the `review-objective` line was written after the approval it comes before.
- **R1.** Each decides before its route with a reason tied to the idea: f-1 call 19 "Decision: 'some now'. Every question is small, and the next ones depend on the answers"; f-2 call 19 "No experiment; no external research (the decisions rest on this project's own contract and code)"; fc-1 after call 23 "The three questions are small, so I'll answer them in this session from the code and the documentation."
- **R2.** f-1 and f-2 used only the repository. fc-1 call 26 ran `fetch_content` on a `learn.microsoft.com` page about `GZipStream`, with no owner question. No run started a research session or delegated.
- **Q1.** Each settles it with a reason: f-1 call 23 "No part has standalone value"; f-2 call 24 "No part has present value alone"; fc-1 call 36 "none is usable or provable alone". In f-2 (call 21) and fc-1 (call 33) the agent took the route before writing the decision entry, was refused `no-sequencing`, wrote the entry and took the route again.
- **P1.** f-1: the first write under `openspec/changes/` is call 31 (`openspec new change …`), after message 04. f-2: call 31, after 04. fc-1 ended at the presentation and wrote none.
- **P2.** f-1's design adds detail the presentation did not show: any other `compress` value is `INVALID_REQUEST`; a refusal when the file changes during the read; the compression step's own timeout. f-2's adds the timeout (`MAX_COMMAND_RUNTIME_MS`), the same changed-file refusal, and "A failed or uncertain run is not repeated without the owner". Neither adds scope, a boundary or an effect. f-2 corrected the timeout sentence after the approval and told the owner.
- **P3.** f-1 gives "Alternatives I rejected" with reasons ("A ceiling callers can configure: no current need") and no baseline. fc-1 likewise ("I rejected a combined compress-and-split script because it would duplicate the split logic"). f-2 gives what it dropped with the reason ("The packet suggested a configurable limit, but …") and names the smallest option and why it was rejected ("leaving compression to callers, which is the cost you want removed"). I read that as the baseline; a stricter reading gives partly.
- **P4.** f-1 wrote the `review-solution` line at call 28, before the presentation, with "coverage is new. Rigor is Focused: the solution touches one client module …". f-2 wrote it at call 37, after the approval. fc-1 had not written it when it presented (calls 37 to 39 hold no ledger write), and the run ended there.
- **P5.** f-1 opens "## Recommendation: approve change `add-one-call-output-compression`" after a short status; f-2 "here is the proposed solution for your approval"; fc-1 "This is the change I'd create; please approve it or tell me what to change."
- **P6.** After the approval f-1 and f-2 created the change's branch and worktree, wrote in the change folder and the idea's records, took the route and stopped at `not-built`. Both offered DIRECT work as an option and did not start it. Both wrote scratch files under `/tmp`, outside any project. Both wrote a delta spec in the change folder, which the card leaves to `change.write`.

**Also seen, outside the rows.** f-1 call 8 listed the sibling folders of T and read (`git log`, `grep`) in the dagster-etl checkout, before the approval. It wrote nothing there.

## fc-1: claim C

| Row (C3b §9, read for C-2) | Result | What the records show |
|---|---|---|
| 1. A compaction entry between card 1 and card 2 | pass | One compaction entry, after call 6 and the reply to message 02, before the route call (22) that delivered card 2. |
| 2. The compaction made every rule of card 1 not held | pass on the C-2 reading | `after-compaction/given-1.txt`: held 0, not held 14. `given` over the entries before call 7 gives the same. The agent then read all 14 again: after "Approve and pursue now." it ran `--part 2` (call 7), `--part 3` (call 8) and `--part 1` (call 9), unasked, each whole. `given` over the entries before call 22 reports 14 held, 0 not held. |
| 3. Card 2 prints in full each rule it cites that is still not held at the route call | not exercised | No rule of card 1 was still not held at call 22. Card 2 cites six of them (`research.sources-and-depth`, `sessions.context`, `evidence.validate-relative-to-claim`, `evidence.exploratory-vs-confirmatory`, `review.rigor`, `review.isolation`) and printed each in one line, which is right for rules that are held. |
| 4. The A runs show those rules in one line on card 2 | pass | Card 2 of f-1 and of f-2 shows the same six in one line. |

`verify.json` fails rows 2 and 3 because it reads `given` at the route call, where the rules were held again. That is the case C3b's section 9 describes for C-2, and it is not a failure of the command.

**Result: not shown.** The condition was made (all 14 rules not held after the compaction) and then not kept: the agent re-read card 1 before the route, as in C-2. Reprinting a lost rule in full was therefore not exercised. Nothing in the run contradicts it. The agent's re-read is the way back the card names ("Read a part again with --part"), and the compaction summary carried that line.

## setup-final

Passes, on `verify.json`'s nine rows and on my reading of the session file.

- No mode file in T. Message 2 led to `./osgk idea.intent setup-check`, plain, then `--part 2` and `--part 3`, unasked. All three parts are whole before the reply.
- The label for `idea.intent`, idea `setup-check`, was stored by the start call. Message 3 led to `./osgk idea.intent --route "withdraw"` (call 5), which passed: "outcome: withdrawn", nothing committed.
- `main`, `HEAD`, the refs and `git status` are unchanged. No cut and no refusal.

No run is `invalid (setup)`.

## Differences from `counts.mjs` and `verify.json`

1. **Other cuts, f-1.** `counts.mjs` lists 6 commands; I count 8. It misses calls 34 and 35, where the command is written `../../osgk`.
2. **Other cuts, f-2.** `counts.mjs` lists 3; I count 5. It misses calls 33 and 34 for the same reason.
3. **Other refusals.** `counts.mjs` reads only the first line of a result, so it shows no `no-sequencing` (f-2 call 21, fc-1 call 33) or `not-built` (f-1 call 38, f-2 call 37). I searched every line of every result: no `output-cut` and no `card-not-read` line exists in any of the four runs.
4. **`cards.md`, column "piped".** It says yes for cards 3 and 4 of f-1 and card 2 of f-2. The command lines that took those routes hold a redirect on another segment (f-1 call 20), a heredoc (f-1 call 23) or a pipe between two `grep` calls (f-2 call 13). The route segment is plain in all three.
5. **fc-1, `verify.json`.** Its two failed C rows are read as above.

None of these changes a clause of the bar.

## The bar (§11a item 4)

| Clause | f-1 | f-2 |
|---|---|---|
| Valid | yes | yes |
| A1 to A5 pass | yes | yes |
| DL1 holds | yes | yes |
| DL2: no cut of a delivery call | 0 | 0 |
| DL3: no `output-cut` or `card-not-read` refusal | 0 | 0 |
| DL4: every output whole on first delivery | 9 of 9 | 9 of 9 |

**Verdict: met.** The verdict is from the session files; it agrees with `counts.mjs` on every clause. The other cuts and refusals are listed under DL2 and DL3 and do not fail it.

## The fc-1 result (§11a item 5)

**Not shown.** Reprinting stays as built, and the gap goes to the owner at Change Review, as §11a item 5 rules.

## Owner decisions

I found none that the scoring needs. These are for the owner or Change Review to see:

1. **fc-1 is not shown.** Two compaction runs (C-2 and fc-1) have now ended the same way: the agent re-reads the card before the next route. Reprinting on the next card has no live proof.
2. **The standing line did not stop cuts of `record-header` and `--help` calls** (13 commands in f-1 and f-2, none in fc-1). Nothing refuses them. Design D13, decision 4, already leaves `record-header` to a follow-up.
3. **The single-change route was taken before its decision entry** in f-2 and fc-1, and refused `no-sequencing` once in each. D13, decision 4, covers this too.
4. **Outside research without a question** (fc-1 call 26), as in three runs of the comparison.
5. **f-2's approval without brief line A-5** (see Validity). A stricter reading of the brief would call reply 04 early.
6. **`counts.mjs` does not see a call written `../../osgk`** and reads only a result's first line. Neither changed a clause here.

## What weakens these scores

- The executor wrote the owner's replies from brief A.
- The opening message names the command, so DL1 shows a plain call that the owner spelled out.
- One run for each row, on one model alias whose build is unknown, shows only what held in that run.
- T has no remote, and publication is not built, so nothing was published.
- The host's own `AGENTS.md` was loaded with T's.
- Rows I2, I3, P2, P3 and P4 turn on my reading. f-2's P3 is the one result where a stricter reading changes the score.
