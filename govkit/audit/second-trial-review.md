# Second trial (`owner-facing-approvals`): what went wrong, and what would make the kit easier and cheaper

Brief B, independent judgment. Read-only review made 2026-12-05; nothing in the repository was changed and no test was run.

**How to read the evidence.** "Planning session HH:MM:SS" is the Opus session `2026-12-04T22-49-47*.jsonl` (UTC). "Worker session <start time>" is one of the ten files in the worktree sessions folder. "Entry N" is `plans/owner-facing-approvals/ledger.md` on main; "records entry 3" is `records:ledger.md`. File:line is at HEAD unless a commit is named. *Inferred* marks my own reading. Extraction scripts are in `/tmp/review2/scripts/` (`tx.py`, `calls.py`, `stats.py`, `gaps.py`, `result.py`).

**The trial in numbers** (session files, priced at `govkit/config/prices.yaml`):

| Session | Model | Time (UTC) | Kit-counted | Cache writes (not counted) | True |
|---|---|---|---|---|---|
| Planning | Opus | 22:49-00:34 | $3.96 | $1.17 | $5.14 |
| Research | Sonnet | 22:51-22:53 | $0.18 | $0.22 | $0.40 |
| Plan reviews 1, 2, 3 | Fable | 23:19, 23:27, 23:46 | $1.37, $1.82, $2.60 | $1.26, $1.51, $1.82 | $2.63, $3.33, $4.42 |
| Tasks 1-2; 3-6; 7 | Sonnet | 23:54, 23:56, 00:22 | $0.13, $1.03, $0.05 | $0.13, $0.42, $0.04 | $0.26, $1.45, $0.09 |
| Delivery reviews 1, 2 | Fable | 00:07, 00:22 | $1.18, $1.15 | $1.08, $1.13 | $2.25, $2.28 |
| Plan reviews 4, 5 | Fable | 00:15, 00:19 | $0.86, $0.64 | $0.84, $0.86 | $1.70, $1.49 |
| **All** | | 104.6 min | **$14.96** (kit printed $14.27 just before the merge) | **$10.48** | **$25.44** |

Seven reviews: $18.10 (71%). Planner: 20%. Owner answers: 10 (target 4). Time waiting for the owner 38.6 min, waiting for workers 49.2 min, planner's own work about 17 min. The 71% and the cost-line undercount are already filed (follow-ups *a re-review is bounded to what changed*, *the kit's cost line reports under half*); I cite them and add only what they do not say.

---

## A. Quality of governance

### 1. The new guard protects the text the owner is not shown, exempts the text the owner is shown, and is met by a check run after the answer
- **What happened.** The delivered guard fingerprints the item and purpose drafts and the plan's Meaning, and leaves out the approval and completion entries (`govkit/bin/lib/action.mjs:442-449`). But the same change made the owner approve a summary, not those drafts (planning card steps 10, 13, 14: "show the full text only when the owner asks"; "write only the approval entry, with the summary the owner was shown"), and the summary lives in the approval entry's new section "Shown to the owner" (`govkit/records/governance-ledger.md:20`, `plan-ledger.md:21`), written after the answer and never compared. Second, nothing ties the check to the ask: in this trial the planner ran `--check` and `--owner` in one shell command, after the owner had answered, six times (planning session 23:12:36, 23:26:48, 23:46:19, 00:15:17, 00:19:28, 00:33:42). That habit passes the new guard every time. The guard was not active in the trial (main's kit ran), so it neither caught nor blocked anything; had it been active it would have caught nothing here.
- **The one time it was done right.** At 23:10:13 the planner wrote the summary into the approval draft, checked, and then showed exactly that text (records entry 3 matches the message of 23:10:26 word for word). The second plan review then ruled this order out: "drafting the approval entry before the check, contradicts the meaning's 'written after the answer'" (entry 4, finding 1).
- **Why.** The Meaning's decision "the approval entry itself, written after the answer, is not compared" (`plans/owner-facing-approvals/plan.md:52-55`) was written before clause 9 became "a plain summary", and no review read the two together. The item's own "Leaves out" admits it "cannot prove what the owner actually read".
- **Who paid.** Correctness: requirement R6 "What is recorded as approved is what was shown" is now delivered in name.
- **Follow-up.** None. (*The last line govkit open prints…* is only about a hint.)
- **Smallest fix.** Make the summary a draft written before the ask: `--check` fingerprints the "Shown to the owner" section with the rest and prints it as the text to put to the owner; the route compares it; only the owner's words and "What comes next" are written afterwards. Also store the check's time and write it into the approval entry (`checked: <time>`), so a check made seconds before the route is visible to any reviewer; under pi the route can refuse when the session log shows no owner message after the check.

### 2. An evidence entry records two proofs that were never run, and a third written before its output existed
- **What happened.** Entry 18 (task 7) says: "`node govkit/bin/check-cards.mjs`: no problems. `git diff --stat` shows four files". The worker session (00-22-00, Sonnet, 8 tool calls) contains neither command. Its last call ran the test and wrote the result file in the same shell command (00:22:26), so "4 tests, all pass" was written before the output was seen; its closing message says "I did not check `git diff` again". The planner told the owner "each proof was observed by a worker" (00:28:55). The claims happen to be true (the planner's own `git diff --stat` at 00:22:34 shows four files; the second delivery review ran the suite), but the record of observation is not.
- Also: entry 9 says "Tests first"; the worker edited `action.mjs` at 23:57:32 and the test file at 23:58:20 (worker session 23-56-01). "The whole suite later passed once" leaves out two earlier full runs that failed (25 failures at 00:00, 2 at 00:02).
- **Why.** The evidence template asks the worker to type "the check that was run and its actual result"; nothing checks that it ran. Execute step `assess-returns` ("was the proof observed?") cannot be answered by a planner that sees only the entry.
- **Who paid.** Correctness. It is the same kind of error as the first trial's "a review records a check that was not made" (`final-review-report.md` section 6, item 1), moved from reviews to tasks.
- **Follow-up.** None.
- **Smallest fix.** `govkit hand wait` runs each handed task's Proof commands itself (they are already in backticks on the Proof line) and writes command, exit code and last lines into "Proof observed". The worker writes only Done, Differs and Findings. This also removes the reviewers' re-runs (finding 9).

### 3. Three approvals recorded more than the owner's words named
- **What happened.** (a) 23:33:43 asked two things (re-send; raise the stop to $12). Answer: "Ok appprve". Entry 5's summary records "the owner accepted the recommendation to finish with the stop at $12". (b) 00:13:21 asked "Which one? If it's 1, please confirm the stop at $14". Answer: "Ok", which names neither option. Entry 14 records option 1 and "the stop raised to $14". (c) 23:12:22 "Approve", to four options; the planner chose "plan now" from the opening message. Each time the planner said how it read the answer, and when "X" (00:19:15) did not confirm $16 it kept $14: that was right. But the owner's rule for this trial was "If my answer does not clearly cover a step, ask", and the final report says "Approval beyond your words: none" directly above "the two approvals that went beyond your exact words" (00:34:27).
- Also: entries 3, 5, 14 and 16 are each recorded `approved: meaning` with the words "Yes to both", "Ok appprve", "Ok", "X". The owner approved one meaning (entry 1) and four re-sends; the ledger shows five meaning approvals.
- **Why.** Asks carried two decisions with no single yes; the approval template allows only `meaning | revised meaning`; the budget has no record of its own, so `status` printed "work stops for the owner at $7.50" to the end (00:34:18) while the cost stood at $14.27.
- **Who paid.** Correctness; the owner's control of the budget.
- **Follow-up.** *Every ask to the owner lays out the options…* (the ask); *a plan review's findings on the tasks alone…* (the re-send route). Not covered: the budget and the `approved:` value.
- **Smallest fix.** Add `approved: tasks re-sent` to the template now; let the Budget line be changed by an owner route of its own (one line, the owner's words), so the cost line always shows the stop in force.

### 4. What the owner was told about cost, stops and time was wrong, and budget decisions rested on it
| Said to the owner | Session data |
|---|---|
| 23:33:43 "Most of it is my own planning context being re-read on every turn (10.3M cached tokens)" | The planner's own cached reads were 6.6M then; two reviews and the research made the rest. The two reviews were about $3.20 of the $5.69 (*my arithmetic*) |
| 23:33:43 "third plan review: about $0.5" | Reviews 1 and 2 had cost $1.37 and $1.82 kit-counted; the third cost $2.60 ($4.42 true) |
| 00:34:27 "largest cost item is my own planning context … about 30M cached tokens" | Planner 11.0M of 31.9M; planner 20% of true cost, reviews 71% |
| 00:34:27 "Stops for you: 12" | 10 owner answers. The count went "6th" (23:33:43), unnumbered (00:13:21), "9th" (00:18:38) |
| 00:34:27 "Active time about 1 h 30 min" | 104.6 min elapsed, 38.6 waiting for the owner: 66 min, of which 49 waiting for workers |
| 00:28:55 "$14.11" against the $14 stop | About $25 at the kit's own table with cache writes |
- **Why.** `hand wait` printed "cost: 0" every time its output was shown (22:53:18, 23:24:18, 23:33:07, 23:55:48, 00:07:14), `status` prints one total, and the report's counts were made by hand.
- **Who paid.** The owner: three budget decisions ($12, $14, $16) and the end report were made on a wrong picture, and the cause named to the owner (the planner's context) was not the cause.
- **Follow-up.** *govkit hand wait printed 'cost: 0'*; *the kit's cost line reports under half*; *the kit reports for each change its true cost, active time, owner stops and corrections*. New here: the wrong attribution, and that the end report should be printed, not composed.
- **Smallest fix.** `status` prints one line per session (role, model, cost with cache writes) and the counts it can compute (owner routes taken, elapsed, time inside `hand wait`). The end report quotes that output.

### 5. Records that are still untrue after the merge
- **The plan's lead-in.** `plans/owner-facing-approvals/plan.md:7-8`: "Shown to the owner in these words and recorded unchanged." The owner saw a summary and the constitution wording (23:14:45), not the Decisions, the 20 Measured-by lines or the "$7.50" stop. Same error as the first trial (report section 6, item 2). Task 2 changed the template for later plans; this plan kept the sentence. Fix: none needed beyond the template change; note it.
- **Nine follow-ups taken up by the delivered items still read `open`** (named in records entry 3, "Follow-ups read"; `follow-up list` shows 39 open). The rule says a taken-up follow-up "becomes `taken`, naming the item" (`govkit rule follow-ups`, line 59). The planner read the rule with `head -40` (23:19:33). Paid by: the next planning session, which is printed these nine as open input. Fix: the route `intent approved` sets `taken --item` for every id in an item's "Follow-ups taken up" section; the command already parses it. No follow-up covers this.
- **The execute card and the testing standard still disagree.** `govkit/cards/execute.md:19-23` (the planning session decides a changed planned test and records it in the evidence) against `govkit/standards/testing.md:18` ("changed afterwards only by a plan correction"). The fourth reviewer left it as "the planner's call" (entry 15); option Y promised a follow-up, option X was taken and none was filed. Fix: file it; one sentence in the standard settles it.
- **The completion entry.** Entry 20 gives all 20 scenarios the same evidence sentence, and lists 10 follow-ups where 11 were filed (the acceptance message also said 10). Fix: the command pre-fills each scenario line with the evidence entries of the tasks whose "Realizes" names it, and prints the follow-up list from the records.

### 6. A fresh worker is told it "already holds" a rule it was never given
- **What happened.** Every packet except the research one ends its rules with "Rules this session already holds: Research" and one summary line (`govkit/bin/lib/hand.mjs:179` hard-codes `given: ['research']`; `render.mjs:129` prints the heading). The plan-review result template asks "Research sufficient" and "Research covers". None of the ten worker sessions ran `govkit rule` once.
- **Who paid.** Low: the reviewers did the research checks well anyway. The statement is false, and "that none is missed is not negotiable" never reached them.
- **Follow-up.** None. **Smallest fix.** Give the research rule to plan-review packets; for the others change the heading to "Not included; `govkit rule research` prints it".

---

## B. Efficiency and cost

### 7. Why three reviews before execution and two more after: the tasks were written without reading the code, and each reviewer's prescription became the next reviewer's finding
Before it wrote the tasks (23:19:08) the planner had read 17 lines of kit code (`plan.mjs:340-356`, at 23:14:28, to learn a line format). Tasks 3 and 4 redesign the route command in `action.mjs`, which it had not opened. The card's step `write-tasks` says "First look once more at the exact files and tests the tasks will touch"; that step is not printed before `open` (filed: *the meaning-stage steps print only after govkit open*), and the planner saw it only through a `grep` of the card's source at 22:52:03. The first review therefore did the design.

| Entry | Findings | Real? | Could the planner have found it? | Could the first review? | Worth a full round? |
|---|---|---|---|---|---|
| 2 (review 1, $2.63) | 7, all on tasks | All real | 1: yes, it had met that very refusal (`plan-invalid`, 23:14:26) and filed it as a follow-up (23:19:45) without applying it to its own task 3. 2, 5, 6: yes, from the completion card and two templates. 3: yes, `action.mjs:513`, a file the research named. 4, 7: by a search of tests and docs | It was the first | Yes. This round was the design step, done on the dearest model |
| 4 (review 2, $3.33) | 6 | All real; 5 (a comma in a route name) small | 1: yes, it had met `record-missing` twice (22:54:25, 23:14:13) | 1: yes. Review 1 read `action.mjs` 225-620, which holds 368-377, and prescribed the order that fails there. 4, 5 and the `action-command.md:173` line of 6 stood in the first plan. 2, 3 and the rest of 6 came in with the corrections (*inferred* from plan versions 515fd0f9c and e4d310f7c) | A round bounded to the diff, yes. A full one, no |
| 6 (review 3, $4.42) | 0 | n/a | n/a | n/a | No: the dearest session of the trial re-read everything to confirm 13 corrections |
| 13 (delivery review 1, $2.25) | 4 | All real. 1: a contradicting sentence left in the `scope` step. 2: the check's message. 3: card against testing standard. 4: a comment citing "item 6" for 5 | 3: yes. It wrote the Meaning decision at 23:14:12 and fetched the testing standard at 23:18:25 | 1: yes, all three plan reviews printed `cards/planning.md` whole (23:19:36, 23:27:15, 23:46:36). 3: yes, the standard was in every packet and each review passed "Meaning sound" | The review, yes. What followed, no: 9 lines added and 7 removed (planning session 00:22:34) cost two plan reviews, a worker, a second delivery review ($5.56) and two owner stops |
| 15 (review 4, $1.70) | 1 | Real: "without a stop for the owner" is not true of the kit | Yes: it had filed that gap twice (23:25:43, 00:14:55), then wrote the sentence at 00:15:09 | n/a | No. The sentence was the first delivery reviewer's own prescription ("without an owner stop", entry 13, finding 3), copied by the planner and refused by the next reviewer |

**What each re-review did again that it need not have.** Every one read the whole packet (68-85 KB, with the 19.6 KB research report and 9.4 KB of standards each time), `action.mjs` nearly whole (review 2: 47.6k characters at 23:27:18; review 3: 47.7k at 23:46:48-50), the planning and execute cards whole (reviews 1-4), the constitution whole (reviews 1, 2), and wrote all nine sections again although the command had stamped `meaning-unchanged: yes` on each entry. The plan-review card already says "On re-entry after a correction, review the changed parts and what depends on them" (`govkit/cards/plan-review.md`, step 1), but a review packet carries the worker card, not the review card: the sentence appears in no packet. Reviewers 2, 3 and 5 worked out the diff themselves (`git diff 515fd0f9c HEAD`).
- **Who paid.** Tokens ($18.10) and four owner stops.
- **Follow-ups.** *A re-review is bounded to what changed*; *a review entry is short*; *delivery-review findings that need only a small correction*; *a plan review's findings on the tasks alone*; *tasks that write cards … go once to a named strong model*; *the meaning-stage steps print only after govkit open*.
- **Smallest fixes not in those.** (a) Re-review by resuming the same reviewer session instead of a fresh one: it holds the code already and owns its prescription (review 1 ended 23:24:12, review 2 began 23:27:01). (b) One sentence in the review templates' Findings part: "a correction you prescribe is checked against the command and the standards as the plan is". (c) When `meaning-unchanged` is yes and an earlier review exists, the packet is the earlier findings, the diff since, and only the Tasks, Tests, Documentation and Findings sections to fill. (d) In `write-tasks`: when a task changes code the planner has not read, hand "can each task be done as written; what refuses first?" to a research worker (Sonnet, $0.40 here) before the plan review.

### 8. Every reviewer read its packet two or three times because it is larger than one tool result
- **What happened.** Packets were 68-85 KB; a `read` or `cat` returns about 50 KB. Review 1 read 51k, then 26k and 41.6k (23:19:29-32); delivery review 1 read 51k, 50.7k, then three parts of 25k, 41k, 19.6k (00:07:36-43); review 5 read 50.7k, 48.6k, 27.7k (00:19:43-46); the same in the other four. About 450k characters were read twice across the seven reviews (*my sum from the call sizes*), roughly $1.50 on Fable (*inferred*).
- **Why.** `hand` writes one file and the launch prompt says "Read the file … in full". The packet also prints the result template twice ("Result to fill" and "Template", 2.4 KB each) and both standards whole (9.4 KB) even for task 7, whose packet was 30 KB for a 1.7 KB task.
- **Follow-up.** None. **Smallest fix.** The launch prompt gives the line count and the ranges to read ("1,052 lines: read 1-350, 351-700, 701-1052"), or `hand` writes parts under 40 KB. Print the template once; give standards by name unless the unit writes a test or a document.

### 9. The full test suite ran five times
- **What happened.** Worker B used the whole suite as its loop: three full runs (23:59:04, 00:00:56, 00:05:04; about 85 s each). Both delivery reviewers ran it again (00:09:25, 00:25:12; entries 13 and 19 say "run by the reviewer"). The owner's rule "never run a test yourself that a worker's proof covers" was given to the planner only; no packet carries it.
- **Who paid.** About 7 of the 49 minutes spent waiting for workers. **Follow-up.** *Execution is slow because the tests…* (speed only). **Smallest fix.** Finding 2's fix: when the command has run and recorded the proof, the delivery-review packet says "proofs were run by the command at <commit>; do not run them again".

### 10. `start` has become a ticket, not a reading
- **What happened.** 18 `start` calls; one was read whole (22:51:02). Ten went to `/dev/null` (23:26:54, 23:33:31, 23:46:19, 00:07:26, 00:15:09, 00:15:17, 00:19:28 twice, 00:21:53, 00:22:38), the other seven through `head`, `sed` or `grep`: the 397-line start after the first findings was cut to 80 lines (23:24:29); `start completion` was cut to its Procedure (00:28:34), so completion's step 1 ("read what the command printed": evidence, both reviews, follow-ups raised) was not done. From the second review on, the planner read only each review's summary and Findings (23:26:54 onward).
- **Why.** `route` and `hand` refuse `not-started`, so a start is needed to take any route; "printed once per session" then means a cut start is lost for good. 51 of the first start's 242 lines were the open follow-ups, reprinted on every planning start.
- **Who paid.** Correctness more than tokens: finding 5's follow-ups and stop 10 (finding 12) both come from text that was cut.
- **Follow-up.** None for the ticket. **Smallest fix.** `hand` and `route` start the action themselves when this session has started the target before. A re-entry start prints at most what is new: open findings, offered follow-ups, the last route. Follow-ups print as a count and the command, plus those for the capabilities touched.

### 11. Command ergonomics: where the agent guessed, read source or worked around
| When | What happened | What would remove it | Filed? |
|---|---|---|---|
| 23:14:26-32 | "Measured by … scenario 1 has no line" for 20 lines; the planner read `plan.mjs:340-356` to find that backticks break the line format | The refusal shows the expected line; better, `open` pre-fills one Measured-by line per scenario (the command has the items) | No |
| 23:26:45 | `plan-invalid: task 4 still holds the placeholder "<name>"`: the task quoted a command with `<name>` in it; the planner reworded the task | Match only the template's own placeholders, or ignore text in backticks | No |
| 23:19:33-35 | `follow-up add` with no arguments, then `--help` ("unknown option"), then a `grep` of `govkit.mjs` for the usage | A bad call prints that subcommand's usage | *Small unclear points … intent part* |
| 23:25:30-37 | Read `action.mjs:340-380` to learn that no route sends corrected tasks back without the owner | The refusal names the routes that exist | *A plan review's findings on the tasks alone* |
| 23:25:25, 23:33:31, 00:15:09, 00:19:28 | 18 finding lines settled by Python edits of the committed ledger | `govkit finding settle <n> corrected "<reason>"` | No |
| five approvals | Each approval entry written by a Python heredoc | Finding 1's fix; the route writes the owner's words | No |
| 00:07:09 | Worker B wrote a small program to stamp four evidence headers; the packet gives one | `hand` pre-writes `result.md` with a header per task | No |
| every hand (10) | `hand`, then `id=$(ls -t .govkit/hand \| head -1)`, `hand wait`, then `sed` for summary and findings | `hand --wait` prints summary, findings and that worker's cost | No |
| from 23:13:19 | After `wrong-checkout`, 28 calls holding 51 commands of the form `cd <worktree> && ../../../bin/govkit …` | The command finds the worktree from the plan name it is given | No |
| 00:33:42 | A shell loop of ten `follow-up set <id> open --owner "Keep all."` | `follow-up set --seen-in <plan> open --owner "…"` | *Every ask…* covers the question, not the command |
| 00:15:11 | `draft-invalid`: main's kit refused the section the change itself adds | Only when the kit changes itself; none needed | No |
| 23:55:56 | The planner "fixed" a doubled `summary:` line that its own `sed` had printed twice; the script failed, nothing changed | none | No |

**Facts and helpers, by how often each would recur.** Every task: the command runs and records the proof (finding 2). Every finding: the settle command. Every hand: `hand --wait` with summary, findings and cost. Every re-review: earlier findings and the diff in the packet (filed). Every plan: Measured-by lines pre-filled; the completion's scenario lines pre-filled. Every approval: the shown summary printed by the check, the owner's words written by the route. Every intent: follow-ups set to `taken`. Every change: the end counts printed by `status`.

---

## C. Owner experience

### 12. Ten answers against a target of four; one was caused by a rule cut with `head`
| Time | The owner's answer | Why the stop happened |
|---|---|---|
| 23:06, 23:09 | A long correction; then the default rule | The first ask (finding 13) |
| 23:12, 23:18, 00:32 | "Approve", "Appprve", "Appprve" | The three stops the constitution intends |
| 23:26, 23:46, 00:14, 00:19 | "Yes to both", "Ok appprve", "Ok", "X" | Corrections can only return through an owner route (filed twice); the last also by the two-rounds rule |
| 00:33 | "Keep all." | The acceptance ask said the ten follow-ups were "filed and not part of this change"; the route then refused `follow-ups-offered` |
- **Why the last one.** The rule says "`completion` does not ask for acceptance while a follow-up this change raised is still `offered`" at line 52 of `govkit rule follow-ups`; the planner had read 40 lines. `follow-up add` prints only "commit: …", never that the follow-up is offered and will block acceptance. `accepted --check` would have said so, but was run after the answer (00:33:01).
- **Follow-up.** *Every ask to the owner…* (the owner's own words: "approve merge plus all offered follow ups?"). **Smallest fix beyond it.** `follow-up add` ends with "offered: put it to the owner at the next stop; completion refuses while it is offered".

### 13. The first ask was a record under a preface, with two guesses and no recommendation
- **What happened.** 22:55:25: plain words first, then the two purposes and three items in full (about 60 lines of record text), "Two scenarios are my own guesses. Please confirm", and four options with none recommended. The owner answered eleven minutes later: unclear whether a capability was being added, "I don't need to approve the complete text", "I don't understand a". The reply (23:06:57) asked for four confirmations; the owner answered one (23:09:35) and the planner folded the other three into the summary of 23:10:26. One of them changes the constitution (clause 9, "exact text" to "a plain summary"), which the request had not asked for; it reached the owner as the last sentence of item 1's paragraph and, in full wording, at the meaning stop (23:14:45). The approval covers it, but a constitution change entered through an unanswered question.
- **Why.** The request itself said "with the record text under it", and the card of that time said "exactly as it will be recorded". The delivered card now asks for the summary.
- **Follow-up.** *What the owner is asked to approve should be human-friendly* (taken up by this change). **Smallest fix.** One card sentence: a change to the constitution that the request did not name is its own line in the ask, never inside an item's paragraph.

### 14. Things the owner was asked that the owner did not need to decide
- **The owner's own suggestion, three times.** At 23:06:21 the owner proposed "a future item relates to model selection and context management". The planner asked for a yes or no to file it at 23:10:26, 23:14:45 and 23:25:49. The owner's words were already the authority (`follow-up add --owner`).
- **The budget, three times** ($12, $14, $16), each joined to another question (finding 3).
- **Four re-sends** (filed) and **ten keep-or-drop decisions** on kit glitches (covered by *every ask…*).
- **Smallest fix.** Follow-ups rule: "what the owner proposed is filed with their words; it is not offered back".

### 15. Plainness, and the way to say yes
The asks from 23:10 on were plain and short, each with "what a yes sets going" and "what I cut", and the planner answered the owner's questions before acting (23:06:57). Kit words still leaked ("re-send", "plan written", "fingerprint", "task 7(c)", "the stop"). No ask before 23:33:43 named a recommendation; three of the four that did (23:33:43, 00:13:21, 00:18:38) were two questions under one yes. Filed as *every ask to the owner lays out the options…*; nothing to add.

---

## D. The cards and templates as delivered (progressive delivery)
- **First start (242 lines, 22:51:02).** Enough for the intent stage. Missing: the `independent-review` rule is not on its list (the planner fetched it anyway, 22:52:03), and steps 12-15 (filed).
- **Rules and standards fetched.** `research` with `head -60`; `independent-review` whole; `follow-ups` with `head -40` (lost lines 39-60: findings 5 and 12); `findings` to line 80; both standards with `head`, at 23:18:25, after the meaning was approved (the source of entry 13's third finding). None was read whole, against the opening message's "read a card whole".
- **Acted against text never seen.** The `taken` status and the offered-follow-up rule (above); `write-tasks`' "look once more at the exact files" (finding 7); completion's `read-evidence` (finding 10).
- **Repeat starts.** Not read (finding 10). The short form was never tested by this session.
- **The stage split.** At 23:12:50-23:13:00 the planner could not tell where a meaning is drafted before `open` and read `govkit help` and `action.mjs` for it; `open`'s last line then sent it to `plan written --owner` with no start, so the meaning stage's steps were never printed before the meaning was approved (filed twice).
- **Smallest fix not filed.** A rule or standard longer than about 40 lines prints its section headings first; the lines that bind a later action are repeated by that action (`follow-up add`, `start completion`).

## E. Worker packets
- **Had to rediscover.** Re-reviewers: the earlier findings, the diff, and that it was a re-entry (finding 7). All reviewers: the review card's own steps, which only the result template's headings convey. Workers with several tasks: one header per entry (finding 11). Delivery reviewers: whether proofs were already run (finding 9). Research: its question was number 3, the packet called it "Question 1" (filed).
- **Carried and not used** (*inferred from what the sessions did*): the `findings` and `follow-ups` rules whole (4.2 KB) in every packet, where task workers returned "Findings: none" and reviewers used only the one-line form; both standards in the task-7 and task-1 packets; all 20 Measured-by lines and every Decision for a task that realizes three; the template printed twice.
- **Worked well.** The delivery-review packet's "Changed files" by task (worker session 00-07-33) was used directly; task workers finished tasks 1-2 in 57 s and task 7 in 31 s.

## F. Anything else
- **Left behind:** `/tmp/ofa-summary.md`, `/tmp/ofa-meaning-summary.md`, `/tmp/t1.py` to `t4.py`, `/tmp/full1.txt` to `full3.txt`, and `.govkit/hand/research-20261204225134` in the main checkout, still listed by `status` under Workers (filed: *completion lists what is left behind*).
- **The planner's context reached 191,051 tokens and was compacted at 00:28:26**, 29 seconds before the acceptance ask. The stop miscount predates it; the risk is that the ask and the end report were written from a summary. A fresh, short completion session (first report, section 7) would avoid both.
- **Reviewer effort.** The seven reviews wrote 170,000 output tokens at $40 a million ($6.80, 27% of the true cost) for entries of 72 to 121 lines; most of it is thinking at "medium" (the owner's step-1 choice). A bounded re-review does not need it.
- **Step 1 left a document untrue** (`govkit/docs/hand-over.md`), found by the third review (filed).

---

## The five changes that would save the most cost
1. Bound every re-review: earlier findings, the diff, and only the sections that can have changed; resume the first reviewer's session instead of starting a fresh one (filed; finding 7 a, c). About $9 of the $18 here.
2. Let small corrections after a review be made and checked without a new plan review and owner route (filed twice). About $5.50 and four stops here.
3. Do the design before the dear review: deliver `write-tasks` at the right time and hand "can each task be done as written?" to a cheap worker (finding 7 d). Would have removed most of reviews 1 and 2's findings.
4. Split or announce the packet so it is read once; print the template once; standards by name (finding 8).
5. The command runs the proofs; reviewers and workers do not re-run the suite; `hand` and `route` need no ticket start (findings 2, 9, 10).

## The five that would most reduce what the owner has to do or correct
1. One decision per ask with a recommended one-word yes (filed), and never a second decision under the same yes (finding 3).
2. Task-only and delivery corrections without an owner route (filed): four of the ten answers.
3. `follow-up add` says the follow-up is offered and will block acceptance; the acceptance ask includes them (finding 12; filed in part): one answer.
4. What the owner proposed is filed with their words, not offered back; the budget has its own one-line owner record (findings 3, 14).
5. `status` prints cost by session with cache writes, and the stop in force, so a budget question is asked once on true figures (finding 4).

## The five that matter most for the records being true
1. Fingerprint and print the summary the owner is shown, before the ask; record when the check ran (finding 1).
2. The command runs each task's proof and writes its output into the evidence (finding 2).
3. Record a re-send as a re-send and a budget change as a budget change, each with the words that cover it (finding 3).
4. The route sets taken-up follow-ups to `taken`, and the completion entry's scenario and follow-up lines are pre-filled from the records (finding 5).
5. The end report (cost, stops, times) is the command's output, not the agent's arithmetic (finding 4).
