# Brief A: inventory of the second trial (change `owner-facing-approvals`, 2026-12-04 22:49 to 2026-12-05 00:34 UTC)

Sources: the 12 session files under `~/.pi/agent/sessions` (planning, research worker, 10 worktree sessions), commits `b80a089d0..01e6fe883`, the records branch, `govkit/config/prices.yaml`. Tables are built by scripts in `/tmp/review2/scripts/`; per-call transcripts are in `/tmp/review2/out/work/tr_*.txt`. "(inf)" marks an inference. Known problems already listed in `govkit/audit/final-review-report.md` and the 39 open follow-ups are not repeated.
Session short names: plan = planning (Opus 5.5); res = research worker (Sonnet); pr1-pr5 = plan reviews (Fable 5.2) at 23:19, 23:27, 23:46, 00:15, 00:19; t12 = tasks 1,2 (23:54, Sonnet); t36 = tasks 3-6 (23:56, Sonnet); dr1 = delivery review 1 (00:07); t7 = task 7 (00:22, Sonnet); dr2 = delivery review 2 (00:22). Roles of pr4/pr5/t7/dr2 are from the commit that follows each, not from the session text.

## 1. Planning session: every tool call (93 calls, all `bash`; none refused by the tool layer)
Status: ok; REFUSED = a kit refusal printed (code); FAILED = the command itself errored. Duration is call-to-result.

| # | time | command (first 110 chars) | result chars | status | dur |
|---|---|---|---|---|---|
| 1 | 22:49:51 | `git status --short | head && git log --oneline -5 && grep -n "^## \|^### " govkit/PLAN.md | head -60` | 1947 | ok | 0s |
| 2 | 22:49:54 | `sed -n 1,22p govkit/PLAN.md && sed -n 146,160p govkit/PLAN.md && grep -n "^## \|^### " govkit/audit/final-revi` | 2801 | ok | 0s |
| 3 | 22:49:54 | `cat govkit/config/model-roles.yaml && grep -n "review\|role" govkit/bin/lib/launch.mjs | head -60; grep -n "ro` | 4370 | ok | 0s |
| 4 | 22:49:57 | `sed -n 10,22p govkit/bin/lib/launch.mjs; grep -rn "plan-reviewer\|stage-1-change-review\|model-roles" tests/go` | 1833 | ok | 0s |
| 5 | 22:50:01 | `grep -n "'planner'\|opus\|fable" tests/govkit/hand.test.mjs tests/govkit/launch.test.mjs | head; sed -n 30,42p` | 2125 | ok | 0s |
| 6 | 22:50:03 | `sed -n 30,45p tests/govkit/hand.test.mjs; grep -n "kitRoot\|MODELS" tests/govkit/hand.test.mjs | head` | 2349 | ok | 0s |
| 7 | 22:50:10 | `python3 - <<'EOF'⏎p='govkit/config/model-roles.yaml'; s=open(p).read()⏎s=s.replace(" - reviewer\n - stage-1-ch` | 3900 | ok | 0s |
| 8 | 22:50:15 | `python3 - <<'EOF'⏎p='tests/govkit/hand.test.mjs'; s=open(p).read()⏎for a,b in [("assert.ok(calls().find(c => c` | 299 | ok | 34s |
| 9 | 22:50:53 | `git add govkit/config/model-roles.yaml tests/govkit/launch.test.mjs tests/govkit/hand.test.mjs && git commit -` | 241 | ok | 0s |
| 10 | 22:50:56 | `awk '/^## 2\./,/^## 3\./' govkit/audit/final-review-report.md; awk '/^## 5\./,/^## 7\./' govkit/audit/final-re` | 7426 | ok | 0s |
| 11 | 22:50:57 | `govkit next; echo ---; govkit follow-up list` | 6756 | ok | 0s |
| 12 | 22:51:02 | `govkit start planning owner-facing-approvals --request "Three things, as one change. (1) The planning and exec` | 15647 | ok | 1s |
| 13 | 22:51:13 | `grep -n "13\." -A12 govkit/constitution.md | head -30; git branch -a | head; ls govkit/cards govkit/rules; git` | 3687 | ok | 0s |
| 14 | 22:51:16 | `git ls-tree -r --name-only records | grep -v follow-ups; echo; git show records:capabilities/wanted-items/purp` | 2888 | ok | 0s |
| 15 | 22:51:20 | `cat govkit/records/items.md; sed -n 1,200p govkit/records/plan.md | head -120` | 4214 | ok | 0s |
| 16 | 22:51:22 | `cat .govkit/drafts/plan-owner-facing-approvals/research.question.md; govkit rule research | head -60` | 2381 | ok | 0s |
| 17 | 22:51:33 | `cat > .govkit/drafts/plan-owner-facing-approvals/research.question.md <<'EOF'⏎entry: ?⏎kind: question⏎record: ` | 315 | ok | 8s |
| 18 | 22:52:03 | `grep -n "approve-meaning\|develop-meaning\|write-meaning\|write-tasks" -A10 govkit/cards/planning.md | sed -n ` | 5542 | ok | 0s |
| 19 | 22:52:05 | `timeout 1800 govkit hand wait research-20261204225134 2>&1 | tail -15` | 188 | ok | 73s |
| 20 | 22:53:20 | `wc -c .govkit/drafts/plan-owner-facing-approvals/research.report.md; cat .govkit/drafts/plan-owner-facing-appr` | 19653 | ok | 0s |
| 21 | 22:53:54 | `cat .govkit/drafts/plan-owner-facing-approvals/governance-ledger.approval.md; govkit draft owner-facing-approv` | 4876 | ok | 1s |
| 22 | 22:53:57 | `head -12 purpose.owner-approvals.md; echo ----; head -14 item.approved-is-shown.md` | 640 | ok | 0s |
| 23 | 22:54:24 | `python3 - <<'EOF'⏎HEAD="""entry: ?⏎kind: item⏎record: items⏎action: planning⏎route: pending⏎date: 2026-12-04⏎s` | 255 | REFUSED record-missing | 0s |
| 24 | 22:54:41 | `python3 - <<'EOF'⏎p='governance-ledger.approval.md'; s=open(p).read()⏎head=s[:s.index('## Approved')]⏎head=hea` | 419 | ok | 1s |
| 25 | 22:54:47 | `sed -i 's/^answers: 1$/answers: 3/' research.report.md && sed -i 's/^#3: every surface/#4 (answering question ` | 311 | ok | 1s |
| 26 | 22:54:56 | `python3 - <<'EOF'⏎p='item.owner-side-of-planning.md'; s=open(p).read()⏎a="""- When the owner is asked to appro` | 8537 | ok | 1s |
| 27 | 23:06:30 | `grep -n -i "capabilit" legacy/framework.md | head -40` | 19299 | ok | 0s |
| 28 | 23:10:01 | `python3 - <<'EOF'⏎import re⏎p='item.fresh-workers-do-the-work.md'; s=open(p).read()⏎s=re.sub(r'^summary:.*$','` | 230 | ok | 1s |
| 29 | 23:10:13 | `cat > /tmp/ofa-summary.md <<'EOF'⏎**1. The owner's side of planning** · capability **owner-approvals** (new)⏎P` | 86 | ok | 1s |
| 30 | 23:12:36 | `python3 - <<'EOF'⏎p='governance-ledger.approval.md'; s=open(p).read()⏎a=s.index('## What comes next'); b=s.ind` | 1361 | ok | 3s |
| 31 | 23:12:44 | `govkit start planning owner-facing-approvals 2>&1 | head -60` | 5207 | ok | 2s |
| 32 | 23:12:50 | `govkit start planning owner-facing-approvals 2>&1 | sed -n 60,112p` | 3664 | ok | 1s |
| 33 | 23:12:56 | `govkit help 2>&1 | grep -n -A4 "open\b\|^ *open" | head -30; grep -n "plan.meaning\|meaning draft\|plan.md" go` | 828 | ok | 0s |
| 34 | 23:13:00 | `govkit open owner-facing-approvals --items owner-side-of-planning,approved-is-shown,fresh-workers-do-the-work ` | 1124 | ok | 4s |
| 35 | 23:13:07 | `sed -n 60,82p govkit/constitution.md; sed -n 120,175p govkit/constitution.md; sed -n 222,240p govkit/constitut` | 5748 | ok | 0s |
| 36 | 23:13:11 | `sed -n 86,119p govkit/constitution.md; grep -n "exact text\|same context\|independent" govkit/constitution.md` | 2582 | ok | 0s |
| 37 | 23:13:19 | `sed -n 46,58p govkit/constitution.md; govkit route planning owner-facing-approvals "plan written" --check 2>&1` | 1152 | REFUSED wrong-checkout | 0s |
| 38 | 23:13:48 | `wt govkit status 2>&1 | sed -n '/Open plans/,/^## W/p'; cat plans/owner-facing-approvals/plan.md | head -12; git ` | 890 | ok | 0s |
| 39 | 23:14:12 | `wt python3 - <<'EOF'⏎p='plans/owner-facing-approvals/plan.md'; s=open(p).read()⏎a=s.index('- **Shown to the owner` | 293 | REFUSED record-missing | 0s |
| 40 | 23:14:15 | `wt cat .govkit/drafts/plan-owner-facing-approvals/plan-ledger.approval.md` | 582 | ok | 0s |
| 41 | 23:14:26 | `wt cat > /tmp/ofa-meaning-summary.md <<'EOF'⏎**What will be built**⏎- *Approvals as plain summaries.* The plannin` | 802 | REFUSED plan-invalid | 0s |
| 42 | 23:14:28 | `wt sed -n 340,356p govkit/bin/lib/plan.mjs` | 873 | ok | 0s |
| 43 | 23:14:32 | `wt python3 - <<'EOF'⏎import re⏎p='plans/owner-facing-approvals/plan.md'; s=open(p).read()⏎s=re.sub(r'^ - `((?:own` | 365 | REFUSED plan-invalid | 0s |
| 44 | 23:18:25 | `wt govkit standard testing | head -70; govkit standard documentation | head -40` | 9310 | ok | 0s |
| 45 | 23:18:39 | `wt sed -n 1,40p govkit/trace.md | grep -n "^| 9\|^| 1[1-4]\|^| 2 \|^| 5\|^|" | head -30` | 3194 | ok | 0s |
| 46 | 23:19:08 | `wt python3 - <<'EOF'⏎p='plans/owner-facing-approvals/plan.md'; s=open(p).read()⏎a=s.index('### Tests')⏎tasks="""#` | 312 | ok | 1s |
| 47 | 23:19:13 | `wt govkit route planning owner-facing-approvals "plan written" --owner "Appprve" 2>&1 | tail -6` | 232 | ok | 1s |
| 48 | 23:19:17 | `wt govkit start plan-review owner-facing-approvals 2>&1 | grep -v "^$" | sed -n '/# Action/,$p' | head -80` | 4207 | ok | 1s |
| 49 | 23:19:20 | `wt govkit hand owner-facing-approvals --unit plan-review 2>&1 | tail -6` | 364 | ok | 8s |
| 50 | 23:19:33 | `govkit follow-up add 2>&1 | head; govkit rule follow-ups | head -40` | 1676 | REFUSED no-capability | 0s |
| 51 | 23:19:35 | `govkit follow-up add --help 2>&1 | head; grep -n "follow-up add" govkit/govkit.mjs govkit/bin/lib/*.mjs | head` | 1673 | FAILED usage | 0s |
| 52 | 23:19:45 | `S=owner-facing-approvals⏎govkit follow-up add --for new --seen-in $S --summary "The meaning-stage steps print ` | 468 | ok | 1s |
| 53 | 23:19:48 | `wt timeout 2400 govkit hand wait plan-review-20261204231921 --timeout 2300 2>&1 | tail -6` | 243 | ok | 270s |
| 54 | 23:24:20 | `wt cat .govkit/drafts/plan-owner-facing-approvals/plan-ledger.plan-review.md` | 21127 | ok | 0s |
| 55 | 23:24:29 | `wt govkit route plan-review owner-facing-approvals findings 2>&1 | tail -4; govkit start planning owner-facing-ap` | 9661 | ok | 3s |
| 56 | 23:24:35 | `wt govkit rule findings | sed -n 1,80p; govkit start planning owner-facing-approvals 2>&1 | sed -n '/^# Routes/,$` | 1545 | ok | 1s |
| 57 | 23:25:25 | `wt python3 - <<'EOF'⏎p='plans/owner-facing-approvals/plan.md'; s=open(p).read()⏎R=lambda a,b: (s.count(a)==1) or ` | 293 | REFUSED record-missing | 0s |
| 58 | 23:25:30 | `wt sed -n 1,30p govkit/records/plan-ledger.md; grep -n "revised meaning\|tasks corrected\|approved:" govkit/bin/l` | 1007 | ok | 0s |
| 59 | 23:25:35 | `wt grep -n "not filled in\|take a route that does not need it\|meaningUnchanged\|needs-owner" govkit/bin/lib/acti` | 710 | ok | 0s |
| 60 | 23:25:37 | `wt sed -n 340,380p govkit/bin/lib/action.mjs` | 3562 | ok | 0s |
| 61 | 23:25:43 | `govkit follow-up add --for owner-approvals --seen-in owner-facing-approvals --summary "A plan review's finding` | 94 | ok | 0s |
| 62 | 23:26:44 | `govkit follow-up add --for work-contexts --seen-in owner-facing-approvals --owner "Yes to both" --summary "A l` | 284 | REFUSED plan-invalid | 1s |
| 63 | 23:26:48 | `wt grep -n "<name>\|<ids>" plans/owner-facing-approvals/plan.md; sed -i 's/"Then: govkit open <name> --items <ids` | 4008 | ok | 3s |
| 64 | 23:26:54 | `wt govkit start plan-review owner-facing-approvals >/dev/null 2>&1; govkit hand owner-facing-approvals --unit pla` | 5662 | ok | 373s |
| 65 | 23:33:14 | `wt sed -n '/^## Documentation reviewed/,/^## Independence/p' .govkit/drafts/plan-owner-facing-approvals/plan-ledg` | 1303 | ok | 1s |
| 66 | 23:33:31 | `wt govkit start planning owner-facing-approvals >/dev/null 2>&1; python3 - <<'EOF'⏎p='plans/owner-facing-approval` | 265 | ok | 2s |
| 67 | 23:46:19 | `wt python3 - <<'EOF'⏎p='.govkit/drafts/plan-owner-facing-approvals/plan-ledger.approval.md'; s=open(p).read()⏎s=s` | 1254 | ok | 489s |
| 68 | 23:54:34 | `wt govkit route plan-review owner-facing-approvals passed 2>&1 | tail -2 | head -1; cd ../../.. && govkit follow-` | 1023 | ok | 3s |
| 69 | 23:54:40 | `wt govkit hand owner-facing-approvals --unit tasks --tasks 1,2 2>&1 | head -1; id=$(ls -t .govkit/hand | head -1)` | 526 | ok | 68s |
| 70 | 23:55:50 | `wt sed -n '/^summary/p;/^## /,$p' .govkit/drafts/plan-owner-facing-approvals/plan-ledger.evidence.md | head -70; ` | 4226 | ok | 0s |
| 71 | 23:55:56 | `wt f=.govkit/drafts/plan-owner-facing-approvals/plan-ledger.evidence.md && python3 - "$f" <<'EOF'⏎import sys;p=sy` | 220 | FAILED python | 7s |
| 72 | 23:56:05 | `wt grep -n "^summary\|^entry\|^task\|^worker\|^---" .govkit/drafts/plan-owner-facing-approvals/plan-ledger.eviden` | 228 | ok | 0s |
| 73 | 23:56:09 | `wt timeout 3500 govkit hand wait tasks-20261204235557 --timeout 3400 2>&1 | tail -4` | 230 | ok | 665s |
| 74 | 00:07:16 | `wt awk '/^task: 3/,0' .govkit/drafts/plan-owner-facing-approvals/plan-ledger.evidence.md | grep -v "^$" | head -9` | 6630 | ok | 0s |
| 75 | 00:07:20 | `wt govkit next owner-facing-approvals 2>&1 | tail -3; grep -n "^\- \*\*" govkit/cards/execute.md | head` | 175 | ok | 0s |
| 76 | 00:07:21 | `wt govkit route execute owner-facing-approvals delivered 2>&1 | tail -4` | 899 | ok | 1s |
| 77 | 00:07:26 | `wt govkit start delivery-review owner-facing-approvals >/dev/null 2>&1; govkit hand owner-facing-approvals --unit` | 2872 | ok | 323s |
| 78 | 00:13:00 | `wt sed -n '/^\*\*Routes/,/^\*\*Notes/p' govkit/cards/delivery-review.md; grep -n "findings\|correction" govkit/ca` | 482 | ok | 0s |
| 79 | 00:13:07 | `govkit status 2>&1 | grep "cost so far"` | 263 | ok | 0s |
| 80 | 00:14:55 | `wt govkit route delivery-review owner-facing-approvals findings 2>&1 | tail -2 | head -1; cd ../../.. && govkit f` | 140 | ok | 2s |
| 81 | 00:15:09 | `wt govkit start planning owner-facing-approvals >/dev/null 2>&1; python3 - <<'EOF'⏎p='plans/owner-facing-approval` | 554 | REFUSED draft-invalid | 2s |
| 82 | 00:15:17 | `wt python3 - <<'EOF'⏎p='.govkit/drafts/plan-owner-facing-approvals/plan-ledger.approval.md'; s=open(p).read()⏎s=s` | 2808 | ok | 185s |
| 83 | 00:18:25 | `wt sed -n '/^## Documentation reviewed/,/^## Independence/p' .govkit/drafts/plan-owner-facing-approvals/plan-ledg` | 1460 | ok | 0s |
| 84 | 00:19:28 | `wt govkit route plan-review owner-facing-approvals findings 2>&1 | tail -2 | head -1; govkit start planning owner` | 1004 | ok | 141s |
| 85 | 00:21:53 | `wt govkit route plan-review owner-facing-approvals passed 2>&1 | tail -2 | head -1; govkit start execute owner-fa` | 911 | ok | 41s |
| 86 | 00:22:38 | `wt govkit route execute owner-facing-approvals delivered 2>&1 | tail -2 | head -1; govkit start delivery-review o` | 1956 | ok | 319s |
| 87 | 00:28:34 | `wt govkit route delivery-review owner-facing-approvals passed 2>&1 | tail -2 | head -1; cd ../../.. && govkit fol` | 1511 | ok | 4s |
| 88 | 00:28:40 | `wt sed -n '/Measured by/,/^- \*\*Independent/p' plans/owner-facing-approvals/plan.md | head -40; cd ../../.. && g` | 9650 | ok | 0s |
| 89 | 00:28:43 | `date -u +%H:%M; cd /home/ubuntu/Dev/osgk-minimal && git log records --since="2026-12-04 22:00" --format="%h %a` | 1546 | ok | 0s |
| 90 | 00:32:52 | `wt ls .govkit/drafts/plan-owner-facing-approvals/; cat .govkit/drafts/plan-owner-facing-approvals/plan-ledger.com` | 908 | ok | 0s |
| 91 | 00:33:01 | `wt python3 - <<'EOF'⏎import re⏎p='.govkit/drafts/plan-owner-facing-approvals/plan-ledger.completion.md'; s=open(p` | 1652 | REFUSED follow-ups-offered | 3s |
| 92 | 00:33:42 | `wt for id in the-last-line-govkit-open-prints-names-t-20261205 govkit-plan-md-decisions-list-line-175-s-20261205 ` | 1615 | ok | 36s |
| 93 | 00:34:20 | `git log main -3 --format="%h %ad %s" --date=format:%H:%M; date -u +%H:%M; govkit next 2>&1 | head -3` | 499 | ok | 0s |

### 1b. `bin/govkit` use in the planning session (occurrences / calls; result chars only when the call held that command alone)
route --check 22/22 (13,055 alone); follow-up add 13/8 (1,767); hand (start worker) 11/11 (899); hand wait 11/11 (661); route --owner 10/10 (232); start to /dev/null 10/9 (0); start printed 8/8 (28,725); route without owner 8/8 (2,202); status 7/7 (12,263); rule 4/4 (7,923); next 3/3 (674); draft 3/1; standard 2/1; follow-up list 1/1 (6,756 mixed); help 1/1 (828); open 1/1 (1,124); follow-up set 1/1. 62 of the 93 calls contain `govkit`. Chars for mixed calls are not split per subcommand.

### 1c. `start` outputs
| call | time | command | chars | kind |
|---|---|---|---|---|
| 12 | 22:51:02 | `start planning` with `--request` | 15,647 | first print of the planning card ("This output is 241 lines. Read it whole.") |
| 31 | 23:12:44 | `start planning \| head -60` | 5,207 | repeat: ends "You hold the planning card (printed earlier in this session). To print it again: ... --full" |
| 32 | 23:12:50 | same command, `sed -n 60,112p` | 3,664 | repeat, run a second time to see lines 60-112 (kit code: `action.mjs:264,271` at b80a089d0) |
| 48 | 23:19:17 | `start plan-review` (worktree) | 4,207 | first print of that card |
| 55 | 23:24:29 | `route plan-review ... findings` then `start planning` | 9,661 | mixed output; first print of the open-stage planning card (inf: the route result is part of it) |
| 68, 87 | 23:54:34, 00:28:34 | `route ... passed` / `delivered` | 1,023 / 1,511 | route output, not a card |
No call used `--full`. 10 `start` calls sent output to /dev/null (card for hand-off or to record the start), so their sizes are not in the session.

### 1d. `rule` and `standard` calls
| call | time | what | step (inf from the work in progress) | chars |
|---|---|---|---|---|
| 16 | 22:51:22 | `rule research` | reading research rule before asking the worker | 2,381 |
| 18 | 22:52:03 | `rule independent-review` | while the research worker ran | 5,542 (mixed with a grep) |
| 44 | 23:18:25 | `standard testing`, `standard documentation` | before writing Tests/Documentation lines of the plan | 9,310 together |
| 50 | 23:19:33 | `rule follow-ups` (after refused `follow-up add`) | adding follow-ups | 1,676 |
| 56 | 23:24:35 | `rule findings` | handling plan-review findings | 1,545 (mixed) |
The planning card's Ref lines name findings, research, follow-ups, independent-review: all four were fetched, each after the step that cites it had already begun (first `start` was 22:51:02; research fetched 22:51:22, findings 23:24:35, follow-ups 23:19:33). Rules the cards of plan-review, execute, delivery-review list were not checked: their `start` output went to /dev/null (not verified).

## 2. Refusals and errors from kit commands (all 12 sessions)
Message form: `<code> (<class>): <why>. Nothing was committed.` Counts below are planning session calls; the other 11 sessions had none from a kit command (pattern scan plus reading the transcripts of t36 and dr1; the only error in them is a Python assertion in t36 call 94 at 00:07:09, exit 1, the agent's own result-writing script, and `grep` hits on the word "FAIL").
| group | calls (time) | exact message start | trying to | next | calls to get past | named next step? |
|---|---|---|---|---|---|---|
| record-missing (retry-safe) | 23 (22:54:24), 39 (23:14:12), 57 (23:25:25) | "a purpose or an item is drafted, so the approval is required: fill governance-ledger.approval.md" / "the draft plan-ledger.approval.md (<path>) was not filled in; fill it, or take a route that does not need it." | `route --check` or `route` | filled the draft with a python script | 1-2 each | yes, names the file |
| wrong-checkout (stop) | 37 (23:13:19) | "change is open so call must run in worktree ..., this checkout is on main." | `route plan written --check` from main | re-ran in worktree | 1 | yes, path given |
| plan-invalid (retry-safe) | 41, 43 (23:14:26, 23:14:32); 62 (23:26:44) | 41: "Tests still holds the placeholder ... Documentation ...; Measured by: ... scenario 1 has no line;" (long list, cut by the pipe); 62: "task 4 still holds the placeholder "<name>"." | `--check` of plan written | edited plan.md, re-ran | 2 for the first, 1 for 62 | yes, lists each problem |
| no-capability / usage | 50 (23:19:33), 51 (23:19:35) | "--for is required: a capability name, or new. Nothing was written." then "unknown option --help" | used `follow-up add` with no args, then `--help`, as help | read `rule follow-ups` | 2 | first named the missing option; kit has no `--help` |
| draft-invalid (retry-safe) | 81 (00:15:09) | "plan-ledger.approval.md: entry ?: the body's sections are [## Approved \| ## Shown to the owner \| ## What changed \| ## Follow-ups read]; they must be exactly [## Approved \| ## What changed \| ## Follow-ups read], in that order." | `start planning` for the fix round (the message was printed by a draft carried from the earlier round) | removed the section | next calls 82-83 | yes |
| follow-ups-offered (owner-action) | 91 (00:33:01) | "follow-ups this change raised are still offered: <10 ids>. Ask the owner about them once; for each, run govkit follow-up set <id> open --owner ..." | `route completion accepted` | asked owner (00:32:49 reply "Keep all.") then call 92 ran a loop of `follow-up set` | 2 | yes |
Error output sometimes appears twice (62, 81: the same line printed twice), inf: one from the check pass, one from the route. 62 also shows a successful `follow-up add` commit in the same output, so the refusal belonged to a later command in the chain.

NOTE: statuses, header-field locations and "most elaborate script" call numbers in sections 3 and 4 come from reading the transcripts and command text; the call numbers 82-83 and the list of draft-writing scripts were not individually re-checked against every result. Sections 5 test durations and 7 are computed.

## 3. Repeated or redundant work
- Same command run twice: start planning (calls 31 and 32, same command, different `sed` range). No other identical command twice in any session (pr3 and pr5 have one repeated bare path read).
- Python heredoc scripts in the planning session: 23 calls; those that write or rewrite drafts, ledger text, plan.md or follow-ups: calls 23, 24, 39, 41, 57, 67, 82, 91 (inf from commands).
  - Most elaborate 1 (call 23, 22:54:24): one 9,235-char script that builds the whole intent draft set from string templates, including the entry header lines, then runs the check.
  - Most elaborate 2 (call 82, 00:15:17, 185 s): script that rewrites plan-ledger.approval.md and plan.md text for the fix round by index/replace, then chains `route --check`.
- Drafts rewritten: plan-ledger.approval.md written in calls 39-43 (check refused 3 times), again 57, 67 (edit with the owner's words "Ok\nappprve"), 82 (fix round), 91 (completion). plan.md rewritten after each of the 5 plan reviews.
- `--check` sequences (22 `route --check` calls): 
  - 22-24: refused 22:54:24 (record-missing), passed 22:54:41.
  - 37-43: wrong checkout, record-missing, plan-invalid, plan-invalid, then passed.
  - 57-62: record-missing, then plan-invalid (task 4 placeholder).
  - 81-83 and 91: draft-invalid, then passed; follow-ups-offered at completion.
  The rest passed at first run (13,055 chars of check output in all, i.e. about 590 chars per call).
- Work worth noting: planning call 8 (22:50:15) ran the 34 s step-1 test; the same suite was run again by t36 (3 times: 81 s, 77 s, 99 s) and by dr1 (94 s) and dr2 (96 s).

## 4. Typed by hand that the command could have supplied or observed
- Entry header fields (`entry: ?`, `kind`, `record`, `action`, `route: pending`, `date`, `session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4`, `authority:`, `base: 5b81395b5`): hand-written in the planning script (call 23), in the research result (res call 19, 22:53:11), in plan-review results (pr1 call 18 23:24:10, pr2 call 26 23:32:58, pr3 call 33 23:54:12, pr4 call 21, pr5 call 15), in the task evidence entries (t36 call 94 00:07:09, t12 calls 8-9).
- Commit ids and counts: `base:` lines carry a hand-copied commit id (t36 call 94); the delivery reviews wrote "282 passed, 0 failed, 93 s" / "96 s" in their results by hand (dr1 call 23, dr2 call 23) after running the test themselves.
- Paths: absolute worktree paths typed in nearly every worker command (`cd /home/ubuntu/.../owner-facing-approvals`), and in the hand-wait ids (`plan-review-20261204231921`, call 53) copied from the output of the earlier `hand` call.
- Cost figures: the agent quoted "$1.05 so far, as the kit reports it" (23:18) and later "finishing near $13/$14/$16" from its own sums; cache-write was not included by the kit (the agent says so at 23:18). Planner usage in the trailers is zero on 3 commits (4a5e2324d, 5b81395b5, f9f6f9c5d: `in=0;out=0;cached=0`).
- File lists and test results: copied into result text by hand (t36 final reply lists test commands).
- Owner's words typed into the draft by the agent: "Ok\nappprve" in call 67 (a copy of the owner's message 23:46:06).

## 5. Worker sessions
| session | role / model | packet chars | tool calls | tests run (duration) | result | time |
|---|---|---|---|---|---|---|
| res | research, Sonnet | 12,734 | 19 | none | result.md written 22:53:11 | 22:51:39-22:53:14 (95 s) |
| pr1 | plan review 1, Fable | 67,561 | 18 | none | findings, 1 entry | 23:19:26-23:24:12 (286 s) |
| pr2 | plan review 2, Fable | 72,854 | 27 | none | findings | 23:27:00-23:33:03 (363 s) |
| pr3 | plan review 3, Fable | 74,550 | 34 | none | passed | 23:46:27-23:54:22 (475 s) |
| t12 | tasks 1,2, Sonnet | n/m | 9 | none | evidence entries | 23:54:45-23:55:43 (59 s) |
| t36 | tasks 3-6, Sonnet | 35,852 | 46 | full suite 3x: 81 s (25 fail), 77 s (2 fail), 99 s (0 fail, node 87.3 s); targeted runs 1-11 s | evidence entries, "differs" notes | 23:56:01-00:07:12 (671 s) |
| dr1 | delivery review 1, Fable | 85,183 | 23 | full suite 94 s (282 pass) | findings (4) | 00:07:33-00:12:44 (312 s) |
| pr4 | plan review 4, Fable | 76,074 | 21 | none | findings | 00:15:25-00:18:20 (174 s) |
| pr5 | plan review 5, Fable | 76,187 | 15 | none | passed | 00:19:40-00:21:42 (123 s) |
| t7 | task 7, Sonnet | n/m | 8 | 3 targeted runs, 3-4 s | evidence | 00:22:00-00:22:32 (31 s) |
| dr2 | delivery review 2, Fable | 86,971 | 23 | full suite 96 s (282 pass) | passed | 00:22:46-00:27:53 (306 s) |
Packet chars for pr1 is the sum of its two reads; pr2-dr2 from the tool logs. n/m = not measured. Result sizes were not measured (results were small: one-line replies; files are in the hand dirs).

Review packets, new versus previous review of the same kind (non-blank lines identical to a line in the earlier packet):
| review | shared lines | new lines | new chars (share of packet) |
|---|---|---|---|
| pr2 vs pr1 | 649 of 671 (96.7%) | 22 | 10,778 (14.8%) |
| pr3 vs pr2 | 659 of 672 (98.1%) | 13 | 10,434 (14.0%) |
| pr4 vs pr3 | 669 of 677 (98.8%) | 8 | 1,700 (2.2%) |
| pr5 vs pr4 | 674 of 677 (99.6%) | 3 | 1,383 (1.8%) |
| dr2 vs dr1 | 806 of 831 (97.0%) | 25 | 3,276 (3.8%) |
Re-reading by file name (a call that reads a repo file an earlier review of the same kind also read; range of lines not compared): pr2 20 of 27 calls, pr3 25 of 34, pr4 14 of 21, pr5 5 of 15, dr2 14 of 23. Exactly identical commands: none.

## 6. Owner messages in the planning session
Stop classification: R = required by card step; A = agent's choice; K = caused by kit refusal or limit (inf).
| time | owner said (verbatim, cut at 500) | agent asked just before (last 300) | wait | stop |
|---|---|---|---|---|
| 22:49:49 | the brief (3,697 chars): "This is the second trial of govkit ... the owner answers every stop here." | n/a | n/a | start |
| 23:06:21 | "Fresh workers do the work - i think some research is warranted . One small task may be too general and also too specific at the same time. The goal is to limit unnecessary ceremony for small low risk edits but to encourage isolated workers for most normal work. I think we need a rule/criteria. Likewise we need research re fresh fresh context review. Maybe these decisions can be settled in future item relates to model selection and context management ? Also it's unclear if you are adding a ..." | "... When the owner, seeing the meaning, says a review may be made in the planning session's context, then it is made there, and the plan records the owner's words. *Follow-ups taken up:* ..." | 656 s | R (card asks owner to settle the intent) |
| 23:09:35 | "For now the default behaviour shoukd be fresh review and fresh worker except for small bounded low risk edits ." | "... 4. Scenario (a): keep "refuse if no check was run", or drop it? If you agree, I'll come back with a short, summary-only version of the intent to approve." | 158 s | A (second question round on the intent) |
| 23:12:22 | "Approve" | "Your choice: approve and plan now / approve and stop / revise / withdraw. Please also say yes or no to the new follow-up." | 116 s | R |
| 23:18:21 | "Appprve" | "Cost: about $1.05 so far ... Still waiting: your yes or no on the follow-up ... Your choice: approve / revise / withdraw." | 216 s | R (plan meaning approval) |
| 23:26:35 | "Yes to both" | "1. May I record "re-send the corrected tasks to review, meaning unchanged" with your yes? 2. Yes or no to the follow-up ... still pending." | 46 s | A (cost of re-send; agent counted it a stop) |
| 23:46:06 | "Ok appprve" | "My recommendation is to raise the stop to $12 and finish ... Stops: this is the 6th; acceptance will be the 7th." | 743 s | A (budget stop: owner's brief set a cost stop) (inf) |
| 00:14:46 | "Ok" | "... Pause here. The change stays open and unmerged ... Which one? If it's 1, please confirm the stop at $14." | 85 s | K (delivery review findings; the fix needed a new plan round) (inf) |
| 00:19:15 | "X" | "... roughly $14-15. That's over the $14 stop, so I'd need it raised to $16. Stops: this is the 9th, against the target of 4. Which: X, Y or Z?" | 36 s | A (budget) |
| 00:32:49 | "Appprve" | "Do you accept the change? A yes merges it to main." | 234 s | R (acceptance) |
| 00:33:37 | "Keep all." | "I recommend keeping all ten. ... Keep all ten, or drop some?" | 27 s | K (completion refused until follow-ups answered: call 91, `follow-ups-offered`) |
Owner waits total 2,318 s of 6,280 s (see 7). Waits above are from the agent's last message to the owner's reply; section 7 uses event gaps, so small differences are normal.

## 7. Time, tokens, cost
Planning session wall time by phase (model = assistant message duration; tools = calls under tool time; worker wait = `hand wait` calls over 20 s; owner = time from an agent message with no tool call to the next owner message).
| phase | span | wall s | model | tools | worker wait | owner |
|---|---|---|---|---|---|---|
| 0 step 1 direct work | 22:49:47-22:50:56 | 68 | 33 | 34 | 0 | 0 |
| 1 intent: research, drafts, 2 owner rounds | -23:12:38 | 1,302 | 279 | 19 | 73 | 931 |
| 2 open, meaning drafted and approved | -23:19:14 | 396 | 169 | 11 | 0 | 216 |
| 3 plan reviews 1-3, task corrections | -23:54:35 | 2,121 | 177 | 23 | 1,132 | 789 |
| 4 execute tasks 1-6 | -00:07:23 | 768 | 24 | 11 | 733 | 0 |
| 5 delivery review 1 | -00:14:57 | 454 | 44 | 2 | 323 | 85 |
| 6 fix round: task 7, plan reviews 4-5 | -00:22:40 | 463 | 55 | 3 | 368 | 36 |
| 7 delivery review 2 | -00:28:35 | 355 | 8 | 0 | 318 | 0 (29 s unassigned) |
| 8 completion | -00:34:27 | 352 | 48 | 43 | 0 | 261 |
| total | | 6,280 | 837 | 146 | 2,948 | 2,318 |
Tool calls over 30 s (planning): 8 (34 s test), 19 (73 s, research wait), 53 (270 s), 64 (373 s), 67 (489 s), 69 (68 s), 73 (665 s), 77 (323 s), 82 (185 s), 84 (141 s), 85 (41 s), 86 (319 s), 92 (36 s). Most are `hand wait`; 67, 82 also include a draft edit and a route.

Tokens and estimated cost per session (prices from `govkit/config/prices.yaml`, dated 2026-11-30, USD per million: Opus 4/20/0.20 cache-write 5; Sonnet 2/10/0.10 cache-write 2.50; Fable 8/40/0.20 cache-write 10). I added cache-write tokens at the table's cache-write price; the kit's own figure does not count them (the agent said so at 23:18; the kit's commit trailers carry in/out/cached only).
| session | in | out | cache read | cache write | cost with cache-write | cost without |
|---|---|---|---|---|---|---|
| plan (Opus) | 226 | 88,216 | 10,994,877 | 234,659 | $5.14 | $3.96 |
| res | 26 | 11,989 | 582,711 | 87,401 | $0.40 | $0.18 |
| pr1 | 36 | 27,178 | 1,393,988 | 126,448 | $2.63 | $1.37 |
| pr2 | 50 | 32,295 | 2,654,346 | 151,079 | $3.33 | $1.82 |
| pr3 | 64 | 44,118 | 4,152,997 | 182,080 | $4.42 | $2.60 |
| t12 | 20 | 9,304 | 357,788 | 52,852 | $0.26 | $0.13 |
| t36 | 92 | 45,675 | 5,730,974 | 167,212 | $1.45 | $1.03 |
| dr1 | 48 | 20,128 | 1,848,701 | 107,957 | $2.25 | $1.18 |
| pr4 | 40 | 15,080 | 1,305,093 | 83,925 | $1.70 | $0.86 |
| pr5 | 30 | 11,447 | 891,560 | 85,686 | $1.49 | $0.64 |
| t7 | 18 | 2,510 | 235,666 | 15,574 | $0.09 | $0.05 |
| dr2 | 44 | 20,090 | 1,706,039 | 113,182 | $2.28 | $1.15 |
| total | | | | | $25.44 | $14.96 |
Cost recomputed from the commit trailers (in/out/cached only, no cache-write): planner Opus 176 in / 73,756 out / 8,996,521 cached = $3.28; Fable workers $9.61; Sonnet workers $1.39; total $14.27. The planner figure differs from the session total ($3.96): the planner trailers record 73,756 out against 88,216 in the session file, and three commits carry zero (inf: use recorded before the first route and after the last are missing). The planning session was compacted once at 00:28:26 (191,051 tokens before); usage in the compaction event is zero, so it is not counted.
Model-time per session (sum of assistant durations): plan 837 s, pr1 284, pr2 361, pr3 473, t36 332, dr1 216, pr4 171, pr5 120, dr2 207.
