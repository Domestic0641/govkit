# Brief A: inventory, third change `observed-proofs-and-cheap-corrections` (facts only)

Window 2026-12-05 01:43-03:40 UTC. Repo /home/ubuntu/Dev/osgk-minimal, read only. Nothing changed, nothing committed, no writing govkit command, no tests run.
Evidence key: `P#n` = planner transcript /tmp/review3/out/tx/01-43-45.txt, entry #n (time given). `tx/<id>` = other session transcript, same folder. `L#n` = plan ledger entry n (plans/observed-proofs-and-cheap-corrections/ledger.md). Commit ids are from `git log e858f17f6..ebe0d106f`. Scripts: /tmp/review3/scripts/. "(inferred)" marks what I worked out and the files do not state.

## 1. Timeline

### 1a. Route commits (branch change/observed-proofs-and-cheap-corrections, time = commit time)
| time | commit | route | ledger entry | owner words on route |
|---|---|---|---|---|
| 01:54:40 | (records branch) | planning: intent approved and planning | records entry | "Appprve ... confirmed: Yes" (P at 02:40:20 `--owner`; see 1c) |
| 02:44:50 | 64f69d578 | planning: plan written | L1 approval | "Approve" |
| 02:49:59 | e08630fcc | plan-review: findings | L2 (8 findings) | none |
| 02:53:35 | e7eecaf84 | planning: plan written | L3 approval (revised meaning) | "Approve . But I authorize review in cotext" |
| 02:58:53 | 3576c94f9 | plan-review: findings | L4 (5 findings) | none |
| 02:59:03 | 2fdaa59b9 | planning: plan written (re-send) | no new entry (inferred: ledger edit only) | none |
| 03:02:16 | 8f47a8397 | plan-review: findings | L5 (2 findings) | none |
| 03:03:25 | 57085fab5 | planning: plan written (re-send) | none | none |
| 03:04:41 | 6783853a3 | plan-review: passed | L6 | none |
| 03:25:34 | 5b2751915 | execute: delivered (tasks 1-3) | L7, L8, L9 evidence | none |
| 03:28:54 | e663725fa | delivery-review: findings | L10 (4 findings) | none |
| 03:29:17 | 2584174db | planning: plan written (re-send, task 4 added) | none | none |
| 03:32:58 | df4d75e77 | plan-review: findings | L11 (3 findings) | none |
| 03:33:14 | 7b45d3f03 | planning: plan written (re-send) | none | none |
| 03:34:30 | 1b5a70a51 | plan-review: passed | L12 | none |
| 03:36:05 | 505408002 | execute: delivered (task 4) | L13 evidence | none |
| 03:37:52 | a534e3a7e | delivery-review: passed | L14 | none |
| 03:40:05 | ebe0d106f | completion: accepted (merged to main) | L15 | "Yes" |
Ledger has 15 entries (git log of `plans/`). Records branch also took follow-up commits: 6bc69a365 02:51:43, d4c7abeff 03:06:15, 2db2075eb 03:07:12, 3f3cf11b5 03:09:26, 01a5bd450 03:28:45, e02c87c4e 03:32:57, 32b21b07c and efe8d3800 03:39:11.

### 1b. Hand-overs (hand ids from `hand`/`hand wait` calls in the planner session)
| handed | id | kind | model | returned | wait |
|---|---|---|---|---|---|
| 01:47:08 | research-20261205014708 | research | Sonnet 5.5 | ~01:52:20 | 295 s (P 01:47:25) |
| 02:44:57 | plan-review-20261205024457 | first plan review | Fable 5.2 | ~02:49:35 | 270 s |
| 02:54:01 | plan-review-20261205025401 | plan review (second, packet 1,094 lines) | Fable | ~02:58:15 | 241 s |
| 02:59:12 | plan-review-20261205025912 | re-review | Fable | ~03:01:03 | 103 s |
| 03:03:28 | plan-review-20261205030328 | re-review | Fable | ~03:04:30 | 62 s |
| 03:09:27 | tasks-20261205030927 | tasks 1,2,3 (one worker) | Sonnet 5.5 (kit's choice; no model flag in `hand`) | ~03:25:00 | 937 s |
| 03:25:37 | delivery-review-20261205032537 | first delivery review | Fable | ~03:28:00 | 145 s |
| 03:29:19 | plan-review-20261205032919 | plan re-review (task 4) | Fable | ~03:31:15 | 115 s |
| 03:33:17 | plan-review-20261205033317 | plan re-review | Fable | ~03:34:26 | 62 s |
| 03:34:33 | tasks-20261205033433 | task 4 | Sonnet | ~03:35:55 | 80 s |
| 03:36:08 | delivery-review-20261205033608 | delivery re-review | Fable | ~03:37:45 | 91 s |
That is 11 hand-overs: 1 research, 6 plan reviews, 2 delivery reviews, 2 task workers. All reviews were fresh workers, none in the planner's context. The kit printed `cost: 0` after each `hand wait`.

### 1c. Owner messages (whole text, time) and the agent's ask just before (last paragraph)
Counting: the session has 19 user messages. Message 1 (01:43:46) is the handoff prompt (/tmp/fix/handoff3.md). That leaves **18 owner answers**. "Gap" = time from the agent's last text to the owner's message (includes owner reading time). Agent "ask" = the last assistant text before the message.

1. **02:02:00** (gap 429 s, P#85) "Small delivery  corrections shoudk enable to be done in context by planner both ; likewise the planner should be able to do a quick plan review or deliver review in context to reoslsev simple findings . Or maybe re-review isnt even needed- the finding would be makers resolved woth the proof . Connected: does a finding get resolsved through a new task that would contain its proof?" Ask before: "**Spend so far:** one research worker (Sonnet). The kit printed `cost: 0` for it, which is the known reporting fault already filed as a follow-up, so I have no kit figure to give you yet." Class: correction / new requirement plus a question.
2. **02:12:14** (575 s) "Can you ask fable 5.2 to find the simplest solution" Ask before: "Say yes to take A: I'll rewrite the corrections item to say that, check the approval again and show you the changed summary before you approve." Class: instruction, not an answer to the ask (the ask got no yes).
3. **02:27:08** (846 s) "First reviews not isolated for the smallest changes either ." Ask before: "Say yes to rewrite the items in this simpler form, run the check again, and show you the new summary with the constitution wording as a separate line." Class: correction.
4. **02:28:53** (91 s) "Yes" Ask before: "Say yes to rewrite the items in the simpler form, run the check again, and show you the new summary, with the constitution wording on its own line." Class: approval.
5. **02:35:35** (305 s) "Follow up - the item summary are wall of text. Imagebt text shoukd be structured in brief paragraphs / billets structured in way easy to read quickly" Ask before: "These are two separate decisions, so please answer each one, for example "yes, yes". Nothing is recorded yet." Class: new proposal (filed as a follow-up at 02:36:02), ask not answered.
6. **02:39:10** (154 s) "Do we really need sonkhcn machinery around recoding my approval? Cant we reuse the agent ?" Ask before: "Answer each decision, for example "yes, yes"." Class: question.
7. **02:40:17** (43 s) "Yes" Ask before: "Say yes to record both with your "Approve" and go on to the plan's meaning and budget." Class: approval.
8. **02:43:49** (100 s) "Approve" Ask before (last paragraph, starts): "- **What's recorded so far:** your intent approval is on the records branch ... Two follow-ups filed in your words ..." (bullet list, ask for the meaning approval). Class: approval of the first plan (L1).
9. **02:53:19** (90 s) "Approve . But I authorize review in cotext" Ask before (02:51:50): "- **The task corrections:** - name the existing tests this change reverses; - make `--unchanged` precise; ..." (revised meaning). Class: approval with a condition added.
10. **02:53:55** (14 s) "A" Ask before (02:53:41): "Say yes to hand the bounded re-review to a fresh worker now." (the kit refused an in-context review). Class: approval, choice of option A.
11. **03:02:11** (55 s) "A" Ask before (03:01:16, two-rounds rule stop): "The kit still prints `cost: 0` for every worker, so I can't report spend against the $6 budget." Class: **forced stop** answered, option A.
12. **03:05:55** (63 s) "Also, why is there a budget for each and every run? Like, we don't need that. I choose A. Like, I don't need to be approving the budget like this." Ask before (03:04:52, budget stop): "**Say yes to** raise the budget to $16 printed and hand task 1 to a worker." Class: **forced stop** answered (A) plus correction.
13. **03:07:01** (40 s) "What we need is just a way to measure how expensive things are afterwards, reliably. Like we had in the other kit, so you could look at that as a follow-up." Ask before (03:06:21): "**Say yes to** go on with A: hand task 1 to a worker now, then tasks 2 and 3, then the first delivery review to a fresh worker, with no more cost stops." Class: correction / proposal, filed at 03:07:12.
14. **03:07:15** (0 s, sent while the agent was working) "wondering why so many workers." Same ask as 13. Class: question.
15. **03:09:18** (113 s from 03:07:24) "So there's an issue with that instruction because the agents handing every task to different workers doesn't make sense. The agent should delegate. Should delegate to the fewest number of workers. ... I think the default is it just delegates the entire thing to the execution worker, all of the tasks, unless there's Time, cost, or quality benefits ..." Ask before: "**Say yes to** hand all three tasks to one Fable worker, then the first delivery review to a fresh worker, with no more cost stops." Class: correction, treated as go-ahead (P#272 03:09:26: "They haven't explicitly said yes"). The ask said Fable; the kit gave Sonnet (P#274 03:09:37).
16. **03:25:14** (sent while the task worker ran) "Also I looked at the plan and I notice the tasks are not decomposed into subtakd they are long paragraphs . Is that an issue for the agent ? Wonder if the meaning bearing records (capability , item, plan, follow up ) shoukd be written In a friendlier style? Openspec had nicely structured artifacts for example" Class: question plus proposal (filed 03:28:45).
17. **03:32:39** (57 s) "Yes, to all. Also, the two retry rule fails here because it can try after an owner turn, it can try two times and And then it comes back the third time to stop. The purpose of that rule is just so that it doesn't loop endlessly unattended." Ask before (03:31:42): "**Say yes to** apply the three corrections and run the plan review, task 4 and the delivery re-review to the end, with no further stop unless one of them finds something that touches the meaning." Class: approval plus new proposal (filed 03:32:57).
18. **03:39:06** (29 s) "Yes" Ask before (03:38:37): "**Say yes to** accept the change, merge it into `main`, keep both follow-ups open, and clean up the worktree and branch. Nothing is pushed, because the publication policy is manual." Class: approval (completion).
Answered-in-the-same-stop: item 5's ask went unanswered; the same two decisions were asked again at 02:36:36 and answered at 02:40:17 ("Yes"). The 02:12 / 02:27 pair follows the same pattern.

Count by class (primary class, my judgement): approvals 6 (#4, #7, #8, #10, #18, and #9 with a condition); approval-plus-correction 1 (#17); forced-stop answers 2 (#11, #12); corrections or proposals 5 (#1, #3, #5, #13, #15); questions or instructions 4 (#2, #6, #14, #16). Total 18. Forced stops by the kit/rules: 2 (03:01:16 two-rounds rule; 03:04:52 budget). Owner words written on a route: #8 "Approve" (L1), #9 (L3), #18 "Yes" (L15), plus the intent approval (01:54:40 route, "Appprve" text at 02:40:20).

## 2. Cost
Source: scripts/cost3.py (usage in every session file). Prices per million tokens (in/out/cacheRead/cacheWrite style as the kit table): sonnet 2/2.5/.1/10, fable 8/10/.2/40, opus 4/5/.2/20. "Kit-counted" leaves out cache-write tokens; "true" adds them.
| session | role | model | turns | kit $ | true $ | start-end |
|---|---|---|---|---|---|---|
| 01-43-45 | planner | Opus 5.5 | 161 | 6.02 | 8.40 | 01:43-03:40 |
| 01-47-13 | research | Sonnet | 32 | 0.64 | 1.10 | 01:47-01:52 |
| 02-45-03 | plan review 1 | Fable | 21 | 1.36 | 2.62 | 02:45-02:49 |
| 02-54-04 | plan review 2 | Fable | 29 | 1.42 | 2.66 | 02:54-02:58 |
| 02-59-15 | plan re-review | Fable | 8 | 0.46 | 1.01 | 02:59-03:01 |
| 03-03-31 | plan re-review | Fable | 5 | 0.27 | 0.69 | 03:03-03:04 |
| 03-09-31 | tasks 1-3 | Sonnet | 54 | 1.27 | 1.83 | 03:09-03:25 |
| 03-25-41 | delivery review 1 | Fable | 10 | 0.66 | 1.71 | 03:25-03:28 |
| 03-29-23 | plan re-review | Fable | 8 | 0.51 | 1.08 | 03:29-03:31 |
| 03-33-20 | plan re-review | Fable | 7 | 0.30 | 0.79 | 03:33-03:34 |
| 03-34-36 | task 4 | Sonnet | 18 | 0.19 | 0.32 | 03:34-03:35 |
| 03-36-12 | delivery re-review | Fable | 8 | 0.42 | 0.92 | 03:36-03:37 |
| **Total** | | | | **13.52** | **23.12** | ratio 1.71 |
Share of true cost by role: planner 36.3% (8.40); research 4.8% (1.10); six plan reviews 38.3% (8.85); two delivery reviews 11.4% (2.63); two task workers 9.3% (2.15). All eight review sessions together: 49.7% (11.48). By kit-counted: planner 44.5%, plan reviews 32.0% (4.32), delivery reviews 8.0% (1.08), tasks 10.8% (1.46), research 4.7%.
Review session count: the files show **8** Fable review sessions (6 plan, 2 delivery), not 7. Section 3 lists all 8.

Kit-printed "cost so far" seen by the planner vs the true figure at the same moment (scripts/cum.py):
| moment | kit printed to planner | cumulative kit-counted (my sum) | cumulative true |
|---|---|---|---|
| 03:04:52 (P line 250, budget stop) | $8.51 | 8.81 | 14.76 |
| 03:37:57 (P line 322, acceptance ask) | $12.71 | 13.22 | 22.76 |
| 03:40:11 (P line 335) | $12.96 | 13.46 | 23.06 |
Printed/true: 0.58, 0.56, 0.56. Earlier cumulative true: 01:54:52 3.46; 02:44:50 5.48; 02:53:41 9.31; 03:01:16 13.73. The planner's own text gave "true cost likely about $21" (03:37) and "about $22" (03:40) (P#327, P#338), against 22.76 and 23.06 measured.
`hand wait` printed `cost: 0` every time (11 returns in the planner session; examples P lines 1136, 2290, 2675, 2789, 2878, 3121, 3166, 3285). The planner said at 02:02 and 03:01:16 it had no figure for spend.
Budget: plan.md:62 and L1 "**Budget:** $6 as the kit prints it (about $10 true). Work stops for the owner at $9 printed." Handoff3's own bound: "well under half" of ~15 = under 7.5. Outcome: work stopped at 03:04:52 when the kit printed $8.51 (under the $9 line; planner stopped on "budget nearly gone" and proposed $16). Owner then said no budget (#12, 03:05:55); work went on past $6 with "no more cost stops". Final printed $12.96 = 2.16 times the $6 budget; true $23.12 = 2.3 times the "$10 true" in the plan. 9 follow-ups were raised in total, two about cost: no-budget-is-set-or-approved... (open, 03:06:15) and a-change-s-cost-is-measured-reliably... (03:07:12).

## 3. The eight review sessions
Bounded packet code: `reviewInputs` in govkit/bin/lib/hand.mjs ~113-164 at e858f17f6. Packet sizes from packets/*.prompt.txt (lines; characters read). Every review session opens its packet with the `read` tool and then runs bash commands (plan.md, source, tests). "Files named" = distinct repo files named in its bash commands (scripts/ and `tx/<id>`).
| session | first / re-review | packet | packet reads | findings | ledger entry (lines) | cost true | other facts |
|---|---|---|---|---|---|---|---|
| 02-45-03 | first plan review (packet 975 lines) | 975 lines | 2 reads (51,064 + 32,909 chars) | 8 (7 corrected, 1 accepted) | L2 (100) | 2.62 | 20 bash calls, 30 files named (cards, constitution, action/hand/complete/records/plan/inputs.mjs); 2 calls ran check-cards/tests |
| 02-54-04 | plan review after revised meaning: full packet (Meaning changed) | 1,094 lines | 2 (51,218 + 51,081) | 5 corrected | L4 (95) | 2.66 | 28 bash, 25 files; ran render.test (10 pass) and check-cards |
| 02-59-15 | bounded re-review (diff e7eecaf84..2fdaa59b9) | 368 lines | 1 (43,774) | 2 corrected | L5 (55) | 1.01 | 7 bash, 15 files named incl. plan.md, records.mjs, complete.mjs, action.mjs, hand.mjs, worker card, a test; wrote /tmp/t.mjs; result.md at 03:00:56 |
| 03-03-31 | bounded re-review | 342 lines | 1 (38,615) | 0 (passed) | L6 (52) | 0.69 | 4 bash, 12 files named (plan.md, ledger.md, worker.md, action/hand/records/target.mjs); 1 test call |
| 03-25-41 | first delivery review | 1,095 lines | 2 (50,821 + 49,463) | 4 corrected | L10 (84) | 1.71 | 10 bash, 22 files; ran 6 proofs (one call 14 s); L10 "Proofs run" lines |
| 03-29-23 | bounded plan re-review (task 4 added) | 332 lines | 1 (30,135) | 3 corrected | L11 (62) | 1.08 | 7 bash, 13 files; 1 test call |
| 03-33-20 | bounded plan re-review | 337 lines | 1 (35,880) | 0 (passed) | L12 (54) | 0.79 | 6 bash, 11 files; no test |
| 03-36-12 | delivery re-review | ~33,453 chars | 1 | 0 (passed) | L14 (49) | 0.92 | 8 bash, 19 files; reran 5 proofs (L14 summary: "its five proofs passed when this review ran them") |
Packet size: first reviews 975 / 1,094 / 1,095 lines; bounded re-reviews 332-368 lines (about 65-70% smaller). Reading the packet cost the re-reviewers one read of ~30-44k characters.
"Only what changed": in every bounded re-review the worker also read material outside the packet: plan.md (02-59-15, 03-03-31, 03-29-23, 03-33-20), source (hand.mjs, action.mjs, records.mjs in all four; complete.mjs, target.mjs in two), tests (check-route/action/hand/render.test.mjs), cards (worker.md, planning.md, execute.md, plan-review.md) and the earlier ledger entries. 02-59-15 also read `git log` and wrote /tmp/t.mjs to try the command. So the packet was bounded; the workers' reading was not (file list per row; transcripts tx/<id>.txt). Cost of the re-reviews fell: true 1.01, 0.69, 1.08, 0.79 against 2.62 / 2.66 for first reviews. The meaning-unchanged line in L5, L6, L11, L12 is "yes"; L4 (revised meaning) got the full packet as designed.

## 4. `plan written` with no owner words
- Planner never typed the `--unchanged` flag. `grep -- '--unchanged'` finds 22 hits in the planner transcript, all inside plan text, test names or kit output, none in a `route planning ... --unchanged` call (scripts/cuts.py list, P).
- It used `route planning <name> "plan written"` with **no `--owner`** four times: 02:59:03 (2fdaa59b9), 03:03:25 (57085fab5), 03:29:17 (2584174db), 03:33:14 (7b45d3f03). Count: **4**.
- Did any stop for the owner? No. Each printed "the Meaning is unchanged since its approval (<commit>): no approval is needed to send the corrected tasks back" (P lines 2760, 2869, 3279, 3380) and committed. Approval commits behind the quoted ids: e7eecaf84, 2fdaa59b9, 57085fab5, 2584174db (so the printed "approval" id moved with each re-send).
- Any approval entry written on a re-send? No. The only approval entries are L1 (64f69d578) and L3 (e7eecaf84). The four re-send commits touched plan.md/ledger.md and added no ledger entry (git log; ledger entry list in 1a).
- A related stop: at 03:33:00 the first attempt at the 4th re-send was refused (see 5), not for owner words.
- Planner worried at 03:01 whether an `--unchanged` reason holding `<` or `>` would later break a plan review (P around 03:01-03:03); it is a `--unchanged` risk the follow-up and task 4 then addressed.

## 5. Kit refusals / errors, and cuts of kit output
Refusals and errors in the planner session (scripts/errs.py + regex of results; none in worker sessions):
| time | message (start) | next action | call cost |
|---|---|---|---|
| 02:29:24 | `git show records:capabilities/work-contexts.md` fatal (wrong path) | `ls-tree` + grep | not separately printed |
| 02:35:55 | `no-capability (retry-safe): --for is required: a capability name, or new` | grep of govkit/bin/lib/*.mjs for flags, then retried | not separately printed |
| 02:41:44 | `plan-invalid (retry-safe)`: Tests / Documentation hold the placeholder | edited plan.md, retried | " |
| 02:41:50 | `plan-invalid (retry-safe)`: same message, "meaning checked; tasks not yet written" | edited, retried | " |
| 02:44:37 | `draft-invalid (retry-safe)`: "approved" is "shown-summary-checked, ...", must be `meaning \| revised meaning` | `sed -i` on the draft | " |
| 02:44:41 | `draft-invalid (retry-safe)`: "## Approved" still holds the template guidance | python edit of the draft | " |
| 03:33:00 | `not-started (retry-safe)` + `dirty-worktree (stop)`: a review reads the commit, the worktree has changes | not understood; started `start planning` again | " |
| 03:33:05 | `other-action-started (stop)`: drafts folder belongs to plan-review | `ls` of the drafts folder, then `start planning --fresh` | " |
| 03:38:03 | `follow-ups-offered (owner-action)`: follow-ups this change raised are still offered (`accepted --check`) | ran the merge check by hand (172 tests); asked the owner | 14 s test run |
Total: 9 refusal events (3 `stop`, 5 `retry-safe`, 1 `owner-action`) plus 1 git fatal. Per-call model cost is not printed by the kit; `usage` per turn exists in the session file but I did not tabulate it per retry.
Worker sessions: the tasks worker (03-09-31) had test failures that were not kit refusals (see 6).

Cutting kit output (scripts/cuts.py): 100 kit invocations in the planner session; **49** were piped through `head`/`tail`/`grep`/`sed`/`cut` or sent to /dev/null (examples: `follow-up list | head -100` 01:43:49, `status | head -60` 01:43:51, `route planning ... "plan written" --check | head -20` at 02:41:43 and 02:41:50, 11 `hand`/`hand wait` calls with `| tail -N`, `help | grep -A3 "hand "` 03:04:44, `route completion ... | tail -4` 03:39:23). 4 commands in the planner session send something to /dev/null. `govkit start ...` printed to /tmp files (`> /tmp/start-*.txt`, `/tmp/sp6.txt` ...) in 5+ calls with only `head -1` shown (P 02:44:52, 02:53:58, 02:59:09, 03:03:2x, 03:33:04); the planner `read` those files 5 times of 18 `read` calls. Worker sessions: 02-45-03 piped `govkit items | head -40` (02:47:22) and a grep `| head -40`; no other worker piped kit output.
Kit source read to learn a command (planner): `cat govkit/bin/lib/hand.mjs` 01:44:31 whole, launch.mjs, action.mjs, records.mjs, complete.mjs (02:51:08 grep for the `follow-ups-offered` refusal), price/usage.mjs, grep of govkit/bin/lib/*.mjs at 02:35:55-02:36:00 for `follow-up add` flags, `sed -n 466,478p plan.mjs` 02:50:27, `sed -n 100,108p hand.mjs`. About 20 such calls in planner (grep `govkit/bin` in planner-calls.txt). Reviewers read source as part of the review (section 3).

## 6. Test commands (who, duration, rerun)
Planner (node --test strings inside plan-writing scripts are plan text, not runs; `scripts/tests2.py`): one real run, 03:38:09, `node --test tests/govkit/framework ... (all declared files)`, 14 s, 172 pass 0 fail (P#327 "172 pass, 0 fail, in 14 s"). Calls at 03:29:15 (9 s) and 03:32:57 (3 s) held test strings and ran python/kit steps; I did not see test output in them.
Tasks worker 03-09-31 (Sonnet): 03:11:31 check-cards + 3 test files (21 s, 27 pass / 7 fail); 03:11:55 (21 s); 03:12:51 (20 s, 33 / 2 fail); 03:13:15 one named test (1 s, fail); 03:13:20 three files + five files (107 s, 35 pass, then 103 pass / 1 fail); 03:15:09, 03:15:17 (records.test 11 pass); 03:15:27 (4 s, 3+1 pass); 03:17:52 (6 s, 2 pass / 1 fail); 03:18:04 (9 s, 3+10+2 pass); **03:18:21 full suite `tests/govkit/*.test.mjs` 95 s, 295 pass**; 03:20:55 full suite 96 s (293 pass / 2 fail); 03:22:33, 03:22:40 (2 s); **03:22:47 full suite 88 s, 295 pass**. That is 3 full-suite runs (279 s) and about 11 smaller runs; reruns after failures: yes (the 7 fail, 2 fail, 1 fail steps each followed by a rerun).
Task worker 03-34-36: 03:35:25 (3 s; 1 pass, 1 named test fail), 03:35:31 rerun (3 s, pass), 03:35:44 (2 s, 1 + 10 pass + check-cards). 3 runs, 1 rerun.
Delivery review 03-25-41: 03:26:19 (14 s) ran 6 proofs (3+1+3+... pass, check-cards ok), once each. Delivery re-review 03-36-12: 03:36:35 (5 s) ran 5 proofs once, all pass.
Plan reviews: 02-45-03 ran check-cards twice (02:47:50, 02:49:33); 02-54-04 ran render.test (10 pass) and check-cards twice (02:55:58, 02:58:09); 03-29-23 and 03-03-31 one call each; 02-59-15 and 03-33-20 none.
Proofs were run by three parties: the task worker (twice for the same proofs), the delivery reviewer (again), and in task 4 once more by the delivery re-reviewer. The planner also ran the declared whole-suite check by hand (172 tests) while a worker had run the whole suite 3 times (295).

## 7. Hand-typed work the command could have supplied (planner, 152 tool calls; scripts in this folder)
- python heredoc scripts: **17** (15 touch ledger.md or a ledger draft; 8 touch plan.md; 4 touch an approval draft). Typical: set `[open]` findings to `[corrected] n · touches tasks: ...` by regex (02:59:02, 03:29:15, 03:32:57), rewrite `plan-ledger.approval.md` (02:30:19, 02:36:25, 02:42:01, 02:44:44), rewrite `plan-ledger.evidence.md` findings (03:25:33), and a ledger "Settled" edit for entry 13 / completion (03:39:23). Also 3 `sed -i` edits of drafts (02:41:50, 02:44:40, 02:44:42).
- Absolute vs relative paths: `/home/ubuntu/Dev/osgk-minimal/bin/govkit` typed in full 51 times, `bin/govkit` 23 times, `$B` variable 41 times; 126 of 152 calls start with `cd /home/ubuntu/Dev/osgk-minimal/.govkit/worktrees/observed-proofs-and-cheap-corrections && ...` (the repeated worktree path). Drafts folder path `.govkit/drafts/plan-observed-proofs-and-cheap-corrections/` typed in full in most draft edits.
- `ls` used 11 times (e.g. 03:33:08 `ls` of drafts after the error); `sleep` 0 times; polling by `hand wait` (11) with timeouts 1800 / 3600 s, never by loop. Two re-reads of the same `hand wait` result by `cat` of the draft (03:03:35, 03:25:45).
- Repeated typed compound lines: the sequence `route <x> findings; start planning > /tmp/..; python edit; route planning "plan written"; start plan-review > /tmp/..; hand --unit plan-review` was typed as one long line 5 times (02:49:58, 03:02:15, 03:28:53, 03:32:57, 03:33:04/11). The 03:33:00 refusal followed from running them out of order inside one such line.
- Typed ledger status words (`[corrected] n · touches ...`) for each of 8+5+2+4+3 = 22 findings across five rounds (L2, L4, L5, L10, L11).

## 8. Handoff3 rules (/tmp/fix/handoff3.md, 4,978 bytes)
| rule | verdict | evidence |
|---|---|---|
| read AGENTS.md, second-trial-review, follow-up list first | kept | P#1-#7 at 01:43:49-01:43:57 |
| read the code a task changes before writing it; trace the order; research worker if unsure | partly kept | research worker 01:47 (Sonnet, 295 s); planner read hand.mjs/action.mjs/complete.mjs/records.mjs before the first plan (P 01:44:31 onward); first plan review still returned 8 findings, 7 on the tasks, and L11 found task 4 pointing at the wrong ledger entry (L10 vs L9) |
| plain language; each ask: options, recommendation, "Say yes to ..."; one decision per ask | partly broken | most asks end "Say yes to ..." (section 1c). Ask 02:30:30 put "two separate decisions" under "yes, yes"; ask 03:31:42 bundled corrections, plan review, task 4 and the delivery re-review under one yes; the 03:07:24 ask said "one Fable worker" while the kit handed Sonnet (P#274) |
| run the check before asking; record only what was shown | kept | `--check` runs at 02:44:37-02:44:44 (before the 02:44:48 route), 03:38:01, 03:39:23, 01:54:40 |
| owner proposals filed as follow-ups with their words, not offered back; planner's own follow-ups go to the acceptance ask | kept | follow-ups 02:36:02, 03:06:15, 03:07:12, 03:09:26, 03:28:45, 03:32:57 carry `--owner`; the two planner-raised ones were offered in the 03:38:37 ask and set open with "Yes" at 03:39:11 |
| read cards/rules/standards whole; no head/sed/grep on them; no start to /dev/null | partly broken | no start went to /dev/null; but `start` output was written to /tmp files and `head -1` shown 5+ times; 49 of 100 kit statements were cut (section 5); the kit message "This output is N lines. Read it whole." was printed each time |
| hand every task to a worker; do nothing beyond one small correction; do not run a test a worker's proof covers; proofs name single tests | partly kept / broken | all code was written by Sonnet workers; planner ran no task edit; planner ran the whole suite once at 03:38:09 (172 tests); task 1-3 proofs named single tests in L7-L9, the task worker ran the whole suite 3 times |
| reviews to a fresh worker; read each review entry whole; take the reviewer's reasoning and check prescribed wording | kept | 8 of 8 reviews fresh Fable (section 1b); planner used `sed -n '/^## Findings/,$p'` and `cat` on the draft after each wait; owner authorised in-context review at 02:53:19, kit refused, owner chose A (fresh worker) at 02:53:55 |
| tell cost only as the kit prints it, say it omits cache-write tokens; do not estimate a review's cost | partly broken | asks say "as the kit prints it ... leaves out cache-write tokens" (03:38:37, 03:40:18); but the same asks add "true cost is likely about $21 / $22", and the 03:04:52 ask estimated a $16 budget for the remaining work |
| minimum-sufficiency pass; four things, no fifth | not clear | four items were delivered (the fourth renamed `proofs-observed-by-review` from `proofs-run-by-command` at 02:29-02:30, per records items), plus task 4 added after the delivery review (L10/L11), plus constitution wording; 9 follow-ups raised |
| log kit faults as follow-ups; do not fix the kit outside the change | kept | `hand wait` prints `cost: 0`, merge check skips tests, no budget measure, two-rounds rule counting: all filed |
| budget proposed with the meaning, well under half of ~15 | proposal kept, outcome broken | $6 printed proposed (L1); total kit-counted 13.52, printed 12.96 (90% of 15) |
| two-rounds rule on plan reviews (findings.md) | kept, then disputed | stop at 03:01:16 after the third review; owner said at 03:32:39 the rule should reset after an owner turn (follow-up filed 03:32:57) |

## 9. Time split (planner session 01:43:46-03:40:18, 117 min)
- Waiting for owner (agent's last text to the next owner message, summed, scripts in this section): 4,073 s total over the 18 gaps, of which 1,069 s (the 03:25:14 message arrived during the task worker's run) and the 0 s message at 03:07:15 are not true waiting. Real owner waits ≈ 3,004 s, **about 50 min (43%)**. Longest: 846 s (02:13-02:27), 575 s, 429 s, 305 s.
- Waiting for workers: sum of `hand wait` calls = 295 + 270 + 241 + 103 + 62 + 937 + 145 + 115 + 62 + 80 + 91 = 2,401 s, **about 40 min (34%)**. Largest: tasks 1-3 at 937 s (15.6 min); first plan review 270 s; second 241 s.
- Planner's own work (remainder): about 27 min (23%): reading and writing before the first approval (01:52-02:44, spread with owner waits), ledger and plan edits, follow-ups.
- Worker-side session spans: research 01:47-01:52; the eight reviews total about 18 min of wall time; the two task workers 16 min + 1.5 min.
