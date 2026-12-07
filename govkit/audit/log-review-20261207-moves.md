# Review: the moves of paseo-remote-exec and adr-production to govkit (2026-12-07)

Read-only review. Nothing in any repository was changed. Times are UTC, 2026-12-07.
Sources: three session logs in `~/.pi/agent/sessions/--home-ubuntu-Dev-osgk-minimal--/`:

- **PRE** = `…T13-40-11-759Z_01a250bb-c16e….jsonl`, "planning · move paseo-remote-exec to govkit" (Opus 5.5 medium)
- **ADR** = `…T13-40-14-632Z_01a250bb-cca7….jsonl`, "planning · move adr-production to govkit" (Opus 5.5 medium)
- **REV** = `…T13-48-01-434Z_01a250c2….jsonl`, the Fable 5.2 reviewer "reviewer: paseo-remote-exec move, capabilities and requirements"

Also the project repositories, the hand-offs in `/tmp/rev7/` and `bin/govkit follow-up list`. `bin/govkit measure` does not apply: both moves are direct work with no plan. Costs are computed from the logs' token counts at the list prices of `govkit/config/prices.yaml` (cache writes included). The logs themselves record cost as 0.

## Where the two moves stand

- **paseo-remote-exec is finished.**
  - Merged into `main` at 14:01:47 (`2d1449d`) and pushed.
  - The project's check was set in `govkit.yaml` at 14:09:47 (`1c00ba8`) and pushed.
  - `git status` is clean and `main` equals `origin/main`.
  - `bin/govkit status` shows the 10 capabilities with 74 requirements.
  - No plan, no `plans/` folder and no session in the project's session folder since the move (the last log there is 2026-11-22). No govkit change has been done in it yet.
  - The project's new `check` (`npm ci … && npm test`, 300 s) has never been run by the kit. Only `npm test` was timed, once (106 s, 199 tests). `npm ci` was not measured.
- **adr-production is not moved. Nothing was applied.**
  - The only artefact is an untracked draft, `/home/ubuntu/Dev/adr-production/.govkit/move/proposal.md` (13:42, 17,508 bytes). It is not in the repository (`git status`: `?? .govkit/`).
  - No branch, no commit, and no ask has been shown yet.
  - ADR's last message (15:55:09) waits on three decisions that were never answered:
    - delete the local branch `change/glossary-file-name-matching`;
    - start an architect review;
    - fix a test after the merge.
  - The session was closed at 21:10:49 (`paseo ls`) with no later log line. No architect session was ever started (`paseo ls -a`).
  - It stopped for two reasons:
    1. At 13:42:24 the check refused the proposal: "the change in flight glossary-file-name-matching is neither finished nor parked". That branch is "one commit ahead" of main, but the commit is only a merge of main with no file difference (ADR 13:40:42). The helper counts commits, not content (`ahead > 0`, `move.mjs` line 170), so it cannot be marked finished. The only other option is to park it, which would file a follow-up for work that is already done. The planner needed the owner's yes to delete a branch.
    2. At 15:33–15:46 the other planner changed the helper and pushed it: it now refuses a proposal without an architect review (ADR 15:54:53). The owner had to tell ADR at 15:54:40 "check the latest version of the move helper" (the only owner message after the hand-off). ADR re-ran the survey and asked three decisions.
  - The draft was written against the old helper. It lacks the architect section and the in-flight line, so it needs rework.
  - The owner has not answered for about 7 hours (15:55 to the review time 22:52).

## 1. Cost, time, the owner's messages

| Session | Elapsed | Turns | Cost (list prices) | Owner messages after the hand-off |
|---|---|---|---|---|
| PRE (Opus) | 13:40:12 to 15:46:58 (2 h 07 min, mostly idle) | 94 | **$6.71** | 9 |
| ADR (Opus) | 13:40:15 to 15:55:09 | 24 | **$1.20** | 1 |
| REV (Fable 5.2) | 13:48:06 to 13:51:45 (about 4 min) | 18 | **$1.92** | 0 |
| **Total** | | | **$9.83** | 10 |

- **PRE cost by phase** (my split):
  - until the owner's yes (13:56:46): $1.82;
  - apply, merge, fix the helper, project check, kit follow-ups (13:56 to 14:10): $1.63;
  - improving the helper for the other projects (15:33 to 15:47): $3.25.
- **Time on the move itself:** 21 minutes from the request (13:40:12) to the merge (14:01:47). The check was set at 14:09:47, and the move was reported done at 14:10:07. The owner's questions then led to 13 more minutes of helper work (15:33 to 15:46).
- **Where the money went.**
  - PRE cache reads were 11.0 M tokens (about $2.2). Output was 104 k tokens ($2.1). Cache writes were 483 k tokens ($2.4).
  - Both planners read the same large specs twice. PRE read `remote-development-mcp/spec.md` (51 KB) at 13:40:32, then printed it again as 44 KB at 13:40:34 and 11.8 KB at 13:40:35. It also read `govkit/PLAN.md` (20 KB, 13:40:17), which the move does not need.
  - The first ask was written at 13:43:32, three minutes after the start. That speed came from the helper's survey (16–18 KB) and a scripted grouping (ADR 13:41:55, `map.py` over 114 requirement keys).
- **Test suites and project checks, counted:**
  - **Project suite (paseo-remote-exec `npm test`): 1 run**, 14:02:08 to about 14:04, 106 s. It was run in the background to measure the project's check, as the hand-off asked. Needed.
  - **Helper tests (`move-from-old-kit.test.mjs`): 4 runs.**
    - 14:03:01, whole file, 11 pass. Needed after the publication fix.
    - 15:42:35, whole file, failed. The output was filtered by `grep`, so the reason was not visible.
    - 15:42:50, a filtered re-run of two tests to see the failure. This was a re-run to read an error, not to see whether it passes. It would not have been needed if the first run had not cut the output.
    - 15:43:03, whole file, 15 pass. Needed.
  - **Project check through govkit: 0 runs.**
  - No govkit-wide test suite was run.
- **Owner's messages (PRE),** each a short sentence: 13:47 "Appprve . Please have fable medium read and edit…", 13:55 "I don't see the reviewer", 13:56 "Yes to all", 13:57 "An issue where all of my previous projects were all balanced…", 14:01 "Yes to all and can you just directly fix the move helper", 14:09 "Yes", 15:33 "what improvements…", 15:37 "also: suggest a strong architect review… yes to all", 15:46 "approve."

## 2. Stops for the owner

**PRE: five stops before the move was done, plus two for helper work.**

1. **13:43:32, first ask.**
   - The message was 23,097 characters. The ask printed by `check` was 19,841 characters (10 capabilities, 74 requirement lines).
   - The planner's notes came first, then the ask, then two extra follow-ups, each ending "Say yes to…".
   - **Shown whole and unchanged:** I compared the pasted ask with `/tmp/rev7/check.txt`. It is identical.
   - The owner answered at 13:47 with "Appprve" and a new instruction (a Fable review). This did not answer the two extra follow-ups. The planner asked about them again (stop 2).
2. **13:48:10, a one-open-point ask** whether "Approve" also covers the two extra follow-ups. A repeat of a question already in stop 1.
3. **13:56:27, the ask again, whole.**
   - It was repeated because the reviewer's edits changed it. The message was 26,232 characters, with 22,864 characters of ask. About 90% of it was text the owner had seen 13 minutes earlier. The planner listed the changes above it, but the helper does not print a difference.
   - The owner answered "Yes to all" in 2 minutes 19 seconds. The planner then ran `apply` and `finish --owner "Appprve… / Yes to all"`.
   - **Recorded approval:** the words are the owner's own and the shown text is the revised ask, so it is covered.
   - I could not see the planner reading `check2.txt` before pasting it. The 13:55:23 call printed only the changed lines (`diff | grep '^>' | head -60`, 6,805 characters). The pasted ask is still exactly equal to the file.
4. **13:57:10, two questions after `finish`:**
   - the publication setting contradicts itself (`govkit.yaml` says manual, `AGENTS.md` says balanced);
   - merge and push, including the owner's earlier unpushed commit `c0fd8c0`.
   - Both could have been in the first ask. The helper does not show the unpushed commit or the policy.
   - The owner corrected the framing at 13:57:52 ("a defect"), and the planner then offered three asks (fix the project, a kit follow-up, merge and push).
5. **14:04:29, three asks:** the npm check, five kit follow-ups, and pushing the govkit repository. The owner answered "Yes" at 14:09:37.
6. **15:34:46, the helper plan,** answering the owner's question. The owner said "yes to all" and added the architect review.
7. **15:44:23, "push govkit".** The owner said "approve." at 15:46:46.

**ADR: 2 stops, none answered.**
- 13:42:40 asked one decision (delete the glossary branch) and told the owner what the draft plan does. No whole ask was shown, because the check refused it. This is the better pattern: nothing repeated.
- 15:55:09 asked three decisions, and decision 1 repeats stop 1.

**The owner had to correct or ask twice** (PRE):
- 13:55:04 "I don't see the reviewer". The reviewer ran from 13:48:06 to 13:51:45 as a hidden sub-agent. The planner had said it would check "when you next write", so the owner waited about 7 minutes without being able to see it.
- 13:57:52 the owner pointed out that the publication policy change is a defect. The planner had offered it as a question with two options.
- 14:01:37 the owner overrode the hand-off's "do not fix the kit or the skill yourself" ("just directly fix the move helper").
- 15:54:40 the owner had to tell ADR to take the new helper.
- 15:33:54 the owner asked what to improve before the next moves. The planner had listed five kit follow-ups at 14:04 but no plan for the other projects.

**Approvals recorded wider than the owner's words**
- **14:09:47 push of the project's `main`.** The planner committed the project's check and pushed it (`git push -q origin main`). The owner's "Yes" answered "Say yes to the npm check". The ask did not mention a push. Pushing is one of the six actions that need the owner's words. The commit message quotes "Owner, directly: "Yes" (to the npm check)", which does not cover the push.
- **14:02:08 push of the `records` branch** (`git push -q origin records`) with the 2 follow-ups just filed. The "Yes to all" at 14:01:37 answered "merge and push" of `main`; `records` was pushed in the same command (14:01:53) as part of that yes, which is a fair reading. The second push, at 14:02:08, is not named by any words.
- **15:44:13 two kit follow-ups set to `done`** with `--owner "yes to all"`. The owner's "yes to all" answered the improvement list. One of the two, "a place for follow-ups found during the move", was listed under "can wait" in that list.
- **Improvements 4 and 5 were approved but not done, and not reported.** The owner said "yes to all". The list had five: (1) paths into the moved folders, (2) a workable ask at scale, (3) refuse while work is live, (4) carry old model settings, (5) a post-merge step. The commit `9186ffdac` and the 15:44:23 report cover 1–3 plus the architect review only. `grep model` in the commit shows no model-settings work. The report says "all four improvements" (the three plus the architect review). So 4 and 5 are silently missing. Item 4 is open as `the-move-from-the-old-kit-carries-a-proj-20261206`. Item 5 has no follow-up.

## 3. Reviews

- **One review: the Fable reviewer (REV), at the owner's request ("fable medium").** Four minutes, $1.92.
  - **Result:** no requirement was moved or dropped. Real findings I checked against the code:
    - "Windows RDP host" was stale. The extension guards three hosts (`docs/mcp.md:74`).
    - "defined below" no longer points anywhere after the split.
    - "no command ever started twice" was false for a start refused as busy and retried on purpose.
    - Plus a rename of `windows-sessions` to `staging-sessions`, because "Windows sessions" reads as logins. Plus about 12 purpose-wording edits.
    - It also reported 11 groups of duplicated requirements and 5 stale scenarios that the helper cannot fix.
  - **All were real.** No false positive found. The owner approved all of them (13:56:46).
  - **Correction round cost:** the repeat of a 22,864-character ask (stop 3 above) and 2 minutes 19 seconds of the owner's reading time. The check also had to be run again. No rework.
  - **Where it ran:** Paseo opened it in `~/Dev/osgk-minimal`, not the project. As a `paseo run` child it was hidden under the planner (PRE 13:48:10, 13:55:14).
- **No plan review, delivery review or fresh review of the helper changes.** The two helper changes (`22e2ec6d6`, 3 files; `9186ffdac`, 3 files, +331/−47 lines) were made by the same session on `main` on the owner's words "directly" and "yes to all", with no item, rating or plan, and reviewed by nobody. 15 tests pass, run by the author. The new architect-review worker has never run live. It was tested only against a fake Paseo (test at 15:43:03).

## 4. Friction with the kit

**Refusals and errors**
- **ADR 13:42:24 `check-refused (stop)`:** "the change in flight glossary-file-name-matching is neither finished nor parked in the proposal". The message does not say that a branch with no file difference can never be "finished". The helper's other message (`move.mjs` line 314) says to park it or finish it under the old kit. Neither fits a branch that is only a merge commit. The planner found the real reason by reading helper source (13:40:33, before writing the proposal) and by a git check.
- **ADR 15:54:53 `check-refused`:** "the proposal has no "## Architect review" section: run the architect review (move.mjs worker <project> --role architect)". The message says how to fix it. It arrived only because the other session pushed a new helper while this move was in flight.
- **PRE: no refusal** from `check`, `apply` or `finish` (passed the first time, 13:42:32 and 13:55:24). PRE 15:41:10 and 15:42:48 are errors in the planner's own edits to the helper and its tests.

**Kit source read to learn something**
- **PRE:**
  - 13:41:45 `paths.mjs` (the `plans/` layout);
  - 13:47:36–45 `launch.mjs`, `hand.mjs` and `paseo --help` to learn how to start a reading worker, because the skill said "through Paseo" without a command;
  - 14:04:09–11 `integrate.mjs` and `check-lock.mjs` to learn that the check runs in a fresh worktree without `node_modules`;
  - 14:09:44 imported `config.mjs` through `node -e` to validate `govkit.yaml` (there is no command for that).
  - 14:02:13–14:02:49 and 15:37:34 (the whole `move.mjs`, 51 KB) are the helper being fixed, not format-learning.
- **ADR:** 13:40:33 and 15:54:51 `grep` of `move.mjs` for the in-flight rule.

**Kit output piped, cut or sent to a file**
- `survey` went to a file and was read whole: 15,994 (PRE) and 18,510 (ADR) characters. Not cut.
- `check` went to a file in some calls (`check.txt` 19,841; `check2.txt` 23,219) and printed in others.
- `apply` was cut with `| tail -40` (13:56:49) and `finish` with `| tail -60` (13:56:51). Their full output is long: the list of 154 removed files, printed in both commands.
- Other cuts: `bin/govkit help follow-up | head -30`, `follow-up set … | tail -4`, `follow-up list … | head -40` (15:33:59), and the surveys of five other projects reduced to 4.7 KB (15:34:30). No card was started in these sessions.

**Text typed that a command could have written**
- PRE typed the whole proposal by hand: 19,843 characters, 74 requirement lines and 10 purposes (13:42:32). ADR used a script over the survey's key list (13:41:55). The helper could write the skeleton from the survey.
- The follow-ups found during the move were added by hand with long `--why` and `--approach` texts (PRE 14:02:04, 14:09:57). The proposal had no place for them (follow-up filed, now `done`).
- `finish --owner "<words>"` and `--owner` on every follow-up: typed, as the kit intends.
- The ask lists removed branches as `(last commit 435901e8485a…40 characters… Merge commit '…')`: a full hash and subject, no date. The hand-off asked for "their last commit date", so the planner supplied the dates itself.

**Hand-overs and waits**
- No govkit `hand`. The one worker (REV) was started with `paseo run` (13:48:03), which made it a hidden child in the wrong folder. The planner detached it at 13:55:14.
- PRE never blocked the owner: the `npm test` was started in the background (14:02:08). The longest blocking call was the poll loop at 14:03:20, which took 45 seconds.
- ADR did not wait on anyone; it stopped for the owner.

## 5. Sessions and workspaces

- **Three sessions, all in `~/Dev/osgk-minimal` (workspace `wks_5c45e3b2594b232b`, the same one as the "strategy" session):** the two planners and the Fable reviewer. No workspace was created for either project. Nothing was started in `~/Dev/paseo-remote-exec` or `~/Dev/adr-production`.
- **Names:** the two planners were named for the task by the launcher ("planning · move … to govkit"). The reviewer had a role-first title. All are fine.
- **Left open:**
  - PRE was archived at 15:54:25 but still listed `idle`.
  - REV was left idle after the move. The planner offered "archive it whenever you like" (14:10:07). It shows as `closed` now.
  - ADR was closed at 21:10:49 with the decisions open.
- **Left behind in projects:**
  - `adr-production/.govkit/move/proposal.md` (untracked, and `.govkit/` is not ignored there, so `git status` shows it).
  - `paseo-remote-exec/.govkit/` (`move/`, `worktrees/`): ignored by the project's `.gitignore`, so harmless.
  - A scratch worktree `/tmp/rev7/wt-move` was created and removed in one command (14:01:47).

## 6. Follow-ups the work filed

**In the kit repository** (14:09:57, "Yes (to the five kit follow-ups)"):

| Follow-up | Status now | Already open under another name? |
|---|---|---|
| `move-skill-say-how-to-start-a-reading-wo-20261207` | done (15:44:13) | no |
| `move-proposal-a-place-for-follow-ups-fou-20261207` | done (15:44:13) | no |
| `windows-change-approval-does-not-recogni-20261207` | open | duplicates the project's own follow-up below (same defect in two repositories) |
| `project-check-runs-without-installed-dep-20261207` | open | no |
| `follow-ups-filed-by-the-move-are-labelle-20261207` ("seen in direct work") | open | no |

**In paseo-remote-exec** (7, all open): five filed by `finish` from the roadmap and the proposal (four install and upgrade roadmap items, and the gzip compression idea), plus two added by hand:
- `make-change-approval-recognise-a-govkit-20261207`;
- `tidy-the-requirements-merge-rules-said-t-20261207`.

**Already open in the kit before the moves and touched by this work:**
- `the-move-s-survey-could-list-every-place-20261206` is delivered by `9186ffdac` (the survey now lists paths into the moved folders) and still shows `open`.
- `the-move-from-the-old-kit-carries-a-proj-20261206` (model settings): approved on 15:37, not done.
- `finish-gives-no-account-of-what-it-alrea-20261206`: still true.
- Not filed at all: the glossary-branch refusal, the publication policy loss (fixed directly, `22e2ec6d6`, no follow-up), the missing post-merge step (improvement 5), and the helper change that left a move in flight with a new requirement.

## 7. Defects and optimisation opportunities, most valuable first

1. **The helper treats a branch that holds only a merge commit as unfinished work, and blocks the move.** Small to medium.
   - Evidence: ADR 13:42:24, `move.mjs` line 170 (`ahead > 0`). The new helper has the same rule (ADR 15:54:53). The refusal text names no way out.
   - The fix has to compare content (tree difference against main). The owner currently has to say yes to a branch deletion that could be shown as "holds nothing". It stopped adr-production.
   - Covered by an open follow-up: none.
2. **A helper change was pushed while a move was in flight, and it moved the finish line for that move.** Medium.
   - Evidence: PRE 15:44:23 says adr-production's move "will be refused until it has an architect review, which costs it one review run". ADR had a finished draft at 13:42. The owner had to tell ADR about the change (15:54:40).
   - The new architect review has never run live.
   - Covered by: none.
3. **Approved improvements were dropped silently (model settings, a post-merge step).** Small to fix, and it matters for adr-delivery.
   - Evidence: owner "yes to all" (15:37:24), the commit list of `9186ffdac`, the "all four improvements" report (15:44:23).
   - Covered by `the-move-from-the-old-kit-carries-a-proj-20261206` for item 4 only.
4. **The helper dropped the project's publication policy and the first ask did not show it.** Small (fixed).
   - Evidence: PRE 13:57:10 (a contradiction between `govkit.yaml` and `AGENTS.md`). The owner called it a defect at 13:57:52, and said test-offload had the same fault. The fix is `22e2ec6d6`.
   - It cost one extra stop (13:57:10) and a helper fix.
   - Covered by: none. The new survey line shows "Publication policy in AGENTS.md: balanced" (ADR 15:54:53). The same is true of unpushed commits: the planner told the owner, the helper does not list them.
5. **Pushes beyond the owner's words in a move.** Small.
   - Evidence: PRE 14:09:47 (`git push -q origin main`) and 14:02:08 (`git push -q origin records`). Neither was in an ask. The helper's own ask covers one merge and one push.
   - Covered by: none. The move skill should say "ask before pushing the check commit", or the helper should write the check.
6. **The ask is repeated whole after the reviewer's edits (about 20 KB twice).** Medium.
   - Evidence: PRE 13:43:32 and 13:56:27 (19,841 and 22,864 characters, shown the same way). The planner's notes before it list the edits. The helper does not print a difference.
   - The new shorter ask in `9186ffdac` should reduce this, but it has not been shown to an owner yet.
   - Covered by: none.
7. **The reviewer was started as a hidden child in the wrong folder, and the owner could not see it.** Small (fixed in the skill by `9186ffdac`).
   - Evidence: PRE 13:48:10, 13:55:04, 13:55:14. The fix is only tested against a fake Paseo.
   - Covered by `move-skill-say-how-to-start-a-reading-wo-20261207` (done).
8. **`finish` leaves the project's check to be written by hand, and the kit has no way to validate `govkit.yaml`.** Medium.
   - Evidence: PRE 14:04:09 (read two kit files to learn the check runs in a fresh worktree), 14:09:44 (imported `config.mjs` to validate the YAML), the check never run (`npm ci` unmeasured).
   - The planner counted this as improvement 5, which was dropped (item 3).
   - Covered by `project-check-runs-without-installed-dep-20261207` (the wording only).
9. **After a move, per-change Windows approval stops working in the moved project.** Medium.
   - Evidence: PRE 13:43:32 (`pi-extension/windows-approval.ts:87` wants `openspec/changes/<name>/`). The old survey searched for the old kit's name, not for `openspec/` paths. The new survey does list paths, so this class is now caught for the next projects.
   - Open in both repositories (duplicate): `windows-change-approval-does-not-recogni-20261207` and the project's own.
10. **Stale open follow-up.** Small.
    - `the-move-s-survey-could-list-every-place-20261206` is delivered by `9186ffdac` and still `open`.
    - Also `follow-up set … done --owner "yes to all"` at 15:44:13 is not the owner's words for those two.
11. **The proposal is written by hand, one line per requirement.** Medium.
    - Evidence: PRE 13:42:32 (19,843 characters typed). ADR needed a mapping script (13:41:55). The new `<spec>/*` line helps for whole specs only.
    - Covered by: none.
12. **The ask prints kit vocabulary and full commit hashes instead of dates.** Small.
    - Evidence: "(from agentless-windows-command-execution, 2 scenarios)" on every line; branches as "(last commit 435901e8485a7950ea21dda7f70cecbefd74824b Merge commit '…')". The hand-off asks for dates.
    - Covered by: none.
13. **The planner read the same large inputs more than once.** Small.
    - Evidence: PRE 13:40:32–35 (the 51 KB spec read, then printed twice); `PLAN.md` (20 KB) was not needed for a move.
    - A skill note ("read each spec once") would remove about 100 KB of context.
14. **No review or plan for the helper changes** (about 330 lines of code, 96 test lines, 85 lines of skill text on `main`). Medium.
    - Evidence: `9186ffdac`, `22e2ec6d6`, "Owner, directly". The skill is outside the kit's own checks. The next move (adr-production) will be its first live test.
    - Covered by: none.
15. **Left-over `.govkit/` folder shows as untracked in an unmoved project.** Small.
    - Evidence: `adr-production` `git status`: `?? .govkit/`. A later `git add -A` would commit the draft.
    - Covered by: none.

### What went wrong or was awkward in the skill and its helper (summary for section 7)
- The helper's in-flight rule counts commits, not content (item 1).
- The old survey could not see the publication policy, unpushed commits or paths into the moved folders. The first two are not in the ask yet (items 4, 9).
- The skill said "start a reading worker through Paseo" and gave no command (item 7).
- The proposal had no place for new follow-ups (now done) and the skill left the project's check to the planner (items 8, 11).
- Helper changes are made on `main` during other moves, with no versioning for the move in progress (items 2, 14).

## Five-line summary
1. paseo-remote-exec moved cleanly in 21 minutes with one reviewer ($9.83 all three sessions, $6.71 for the main planner); adr-production is stuck at a draft proposal, nothing applied, with 3 owner decisions open since 15:55 and its session closed at 21:10.
2. Two real defects: a merge-only branch blocks the move as "in flight" (ADR 13:42:24), and the helper lost the project's publication policy (fixed directly, `22e2ec6d6`).
3. The owner's "yes to all" on improvements was only partly carried out: model settings and the post-merge step were left out and not reported; the project's `main` was also pushed once (14:09:47) with no words naming a push.
4. The whole ask was shown twice (19.8 KB then 22.9 KB, identical wording) and four stops came after the first ask; the new helper is untested live and was pushed while a move was in flight.
5. The 7 follow-ups filed in the project and 5 in the kit are sound; one kit follow-up is already delivered but open, and the glossary-branch refusal, the dropped improvements and the lack of a review for the helper changes have no follow-up.
