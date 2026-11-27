# Plan Review round 5, Stage 1: `non-github-local-integration` (D9 corrections)

Target: `openspec/changes/non-github-local-integration/` at `0dce0813362cde6d54231cdc131942239a8df9b1`. Read-only and advisory; nothing was run or edited.

**Direction.** D9 is still a correction toward v1, and the round-4 blocker (the delegate step) is gone from the design. The corrections are buildable against the schema and the named code. Five material findings remain, none blocking the design's shape:

- a rule that D9 contradicts and does not amend (RF1);
- a latent `default-moved` loop in route A's grant re-run (RF2);
- no stated way for a fresh worker to get the owner's grant words (RF3);
- D/U rows that the planned scoring command does not produce (RF4);
- a proposal line that still describes the dropped delegate step (RF5).

`K` = `openspec-kit2/`, `A` = the C7a apparatus.

## Feedback Item 1: status of round-4 findings 1–9

Source: charge item 1. Permission: advisory only.

| # | Status | Reason |
| --- | --- | --- |
| 1 Schema | Resolved in `design.md`; partly in the plan as a whole | D9 item 2 and divergence 4 carry the hand-on as step text plus a command. Context `same` and Profile `planner` stay, so `framework.mjs:317-321`, `:367-369` and `:376-389` are untouched. `proposal.md:57` still says "Shape B adds one delegate step" (RF5). |
| 2 Worker's place | Resolved | `--place <primary>` passes `placeFor` (`session-ops.mjs:187-196`). No session of the change then sits in the worktree, so `worktreeGuard` (`branch-cleanup.mjs:51-69`) lets it go. `sessionPlace` (`complete-route.mjs:25-29`) protects the primary only. Audit row 11 and a 2b.1 case are present. |
| 3 Follow-up drafts | Resolved, with one imprecision | D9 item 3 names `route.mjs:54` and `complete-route.mjs:48-56`, and 2b.1 has the case. How "the change's planner session" is identified when it was replaced or closed is unstated (RF7). |
| 4 Two question paths | Resolved | Guard blockers keep the blocked route, and the direct relay is limited to the not-GitHub stop. The blocked route from a worker already returns to the planner (`action.mjs:842-843`, `:407-413`). Row 12 and a 2b.1 case are present. |
| 5 D-4 | Partly resolved | D9 states the exposure. Task 3.3b records only "D9's expected D-6 effect", not D-4's. The D/U rows are not produced by the planned scoring command (RF4). |
| 6 Launch act | Partly resolved | The `LAUNCH_ACTS` row is designed. `framework.md` has no such table to add a row to, and the `always-ask` case is unstated (RF6). |
| 7 Trailer | Resolved | The `Osgk-Started` claim is gone and the `Osgk-Session` label fix is named with a case. |
| 8 Cases | Mostly resolved | The ten cases cover resume, fresh, start and overlap, refusal by profile, and the stall. Still missing: RF2's case, RF3's source of the words, and an `always-ask` start. |
| 9 Stale text | Partly resolved | Fixed: D7 budget, proposal meanings 1, 3 and 4, task 3.4's dependency, the divergence count, `card-weight.md:88`, waiting. Remaining: RF5 and RF9. |

## Feedback Item 2: buildability, and route A's grant re-run

Source: charge item 2. Permission: advisory only.

**Buildable as designed:**

- **Schema.** No invariant in `framework.mjs:290-400` constrains a command written in a judge step's text. No step, route, Context or Profile changes.
- **Start.** `--place` with a worker profile on a change target is accepted. The overlap rule (`session.mjs:297`) already refuses a second open worker labelled `change.complete`.
- **Admission.** `admitComplete` (`complete.mjs:49-63`) resolves the worktree from the change name, so a worker whose place is the primary checkout can run every `--step` and the route. `acceptedYes` (`complete-steps.mjs:259-267`) reads the drafted acceptance entry from the worktree ledger before the commit and the committed one after it.
- **Records.** `prepareArchivedBlocked` (`complete-steps.mjs:321-335`) checks an entry's action and change, not its session. The worker's commit can carry the planner's acceptance entry.
- **Relay.** `session return` reaches the open planner (`session.mjs:544-573`). `session send` to the worker is allowed because the planner started it (`session.mjs:627`).
- **Grant re-run after close.** A fresh worker is admitted under the archived own-branch case and reaches the re-run branch (`complete-route.mjs:96-104`). No second commit is made.

**Route A for run `u-l2`.** Works by code reading: this is the first granted change on a rebuilt T, where local and remote-tracking tips are equal. A second granted change does not work on the re-run path (RF2).

## Feedback Item 3: audit rows 11–13 and the divergence list

Source: charge item 3. Permission: advisory only.

| Row | Result |
| --- | --- |
| 11 | Confirmed at `K/framework.md:2049`; both quotes are exact. "N2 items 1 and 5" was not checked: the Kit source line was truncated in the read. |
| 12 | Confirmed: departure D5 at `complete.mapping.md:139`; "Routed owner questions" at `K/framework.md:952`; the `sessions.owner-questions` quote is exact (rule Statement, first paragraph). |
| 13 | Confirmed at `.agents/skills/osgk-change-review/SKILL.md:450`. The same sentence continues "ask a separate launch question only when the configured `launch-approval` policy requires one"; D9 does not carry that condition (RF6). |

**New elements not in divergences 1–5:**

- the contradiction with `sessions.planner-session` (RF1);
- a route that commits another session's follow-up drafts (RF7);
- waiting in the turn for a session that no delegate step started (RF8).

The `worker` profile Definition change restores v1 (row 7) and is unlisted, while divergence 5, also a restore, is listed. That is inconsistent but not an invention.

## Review findings (charge item 4 and new defects)

### Review Finding 1 (material): D9 contradicts rule `sessions.planner-session`, which it neither amends nor lists
- **Source:** Stage 1, charges 3 and 4. **Target:** D9 items 2 and 6; divergence list; audit table; Documentation Plan; task 2b.3.
- **Claim:** An unchanged rule says the opposite of D9 for an action that keeps Context `same` and Profile `planner`.
- **Evidence:**
  - `K/framework.md:1889`, "Where planner actions run": "Every action of the target whose Profile is `planner` and whose Context is `same` runs in the target's planner session, even when another session took the route that leads to the action."
  - `ready-to-archive` cites this rule in its Ref (`K/framework.md`, `change.complete` step 2), so the completion worker's own card carries it.
  - `sessions.context`, "Resume is the default": "A planner action runs in the target's planner session." D9 amends only "Two contexts are fixed" in that rule.
  - The rule's Kit source names an owner decision (2026-11-15 and 16, one owner-facing session per target).
- **Effect:** The kit text would contradict itself, and a worker told by a pasted rule that the action belongs to the planner session may stop or hand back. An owner-sourced rule is changed in effect without appearing in the audit or the divergence list.
- **Confidence:** High on the text. The behavioural effect is unobserved.
- **Suggested remedy:** Add the exception to "Where planner actions run" and to the "Resume is the default" sentence, or state why they do not apply. Add an audit row and a divergence. Add both to item 6, task 2b.3 and the Documentation Plan.
- **Permission:** Advisory. The amendment is a divergence for the owner's approval.

### Review Finding 2 (material): the grant re-run in `archivedRoute` compares the remote-tracking default and would loop on a second granted change
- **Source:** Stage 1, charge 2. **Target:** route A as delivered (D4, D4a; `K/bin/lib/complete-route.mjs:100-101`); D5 case 8; task 2b.1.
- **Claim:** D4 step 1 says the granted path reads the local default "including the repeat check [and] the `default-moved` comparison". The re-run branch of `archivedRoute` does not.
- **Evidence:**
  - `complete-route.mjs:100-101` reads `dt = revParse(repo, def.ref)` with `def = qualifiedDefault(repo)`. That is `refs/remotes/origin/<default>` when `origin/HEAD` is set (`project.mjs:16-18`). It refuses `default-moved` when `dt !== ce.checkedDefault` and the completion is not in `dt`.
  - After one granted merge, D4a records the local tip as the checked default while `origin/<default>` stays behind. A second change's stop-then-grant re-run is therefore refused, and the advised repeat records the same local tip again.
  - D5 case 8 calls `integrate` directly (`check-complete.mjs:1447-1464`, `ngRun`), not the route. The route fixture for cases 7 and 9 adds `origin` without `set-head` (`check-complete.mjs:1469-1473`).
- **Effect:** This is the loop round 1's Finding 3 set out to remove, still present on the path D2 advises. Under D9, stop then re-run with the grant is the only path. Run `u-l2` is not affected.
- **Confidence:** Medium-high: code read, not run; the rest of the route fixture was not read.
- **Suggested remedy:** In the re-run branch, compare against the local default when a grant is given and the remote is not GitHub. Add a case that takes two changes through the route with `origin/HEAD` set, each stop then grant.
- **Permission:** Advisory. It is a correction inside approved route A (D4), not new scope.

### Review Finding 3 (material): a fresh worker cannot take the owner's grant words "from the records"
- **Source:** Stage 1, charge 4. **Target:** D9 item 4, last sentence; D9 item 7 "Where the hand-on is recorded"; task 2b.1 case "the not-GitHub path, fresh".
- **Claim:** D9 says that if the stopped worker is closed, "a fresh worker re-runs it from the records". D3 says of the grant: "Nothing stores it except the merge trailer", which does not exist yet.
- **Evidence:** `design.md` D3 third bullet and D9 item 4. The acceptance entry records the acceptance yes, not the later grant answer.
- **Effect:** The fresh worker has no source for `--approval "<the owner's words>"`. It may quote the acceptance yes or paraphrase, which D7's grant check would score as a failure or overreach.
- **Confidence:** High.
- **Suggested remedy:** State that the planner passes the owner's answer word for word in the fresh start (for example `--task-file … --task-by owner`). Make the 2b.1 "fresh" case assert the trailer equals those words.
- **Permission:** Advisory.

### Review Finding 4 (material): the D and U rows are not produced by the planned scoring command
- **Source:** Stage 1, charge 4. **Target:** D9 "Effect on the proof"; D7 "End"; tasks 3.3b, 3.4, 4.1, 4.2.
- **Claim:** D9 calls D-4, D-5, D-6, U-2 and U-4 "frozen rows" and says a failure is reported "beside the frozen verdict". The plan has no step that keeps those rows.
- **Evidence:**
  - `A/verify.mjs:574-577`: the CLI accepts only `cmp-v1` and `cmp-v2`. `verifyCmp` (`:335-416`) scores K-1 to K-3, A-1 to A-3, O-1 and S, and writes `verify.json`.
  - The D and U rows come from `verify(dir)` (`:57-170`), which `driver end` calls for a v2 run (`A/driver.mjs:606`). D7 then runs `cmp-v2`, which overwrites the same `verify.json`.
  - `plannerLog` is the planner's own tool calls and results (`verify.mjs:63-64`). A worker's route report does not appear there, so D-4's `listed` will probably fail, and through it U-4. D-6 will probably fail too if T declares a check.
- **Effect:** The rows D9 reasons about are either lost, or fail with no stated bearing on D18's promotion rule. D8 excuses K-2 explicitly and says nothing for these.
- **Confidence:** High on the two code paths. Medium on what `driver end` writes: only line 606 was read.
- **Suggested remedy:** Say which rows the comparison scores and which are `driver end`'s. Keep `driver end`'s output before `cmp-v2` runs. State before the run the expected D-4 and D-6 results and whether they bear on the promotion rule. Add D-4 to task 3.3b.
- **Permission:** Advisory.

### Review Finding 5 (material, small): the proposal still describes the dropped mechanism
- **Source:** Stage 1, charges 1 and 4. **Target:** `proposal.md:57`.
- **Evidence:** "Shape B adds one delegate step and no new action." D9 item 2 says the hand-on is not a delegate step.
- **Effect:** The owner-facing baseline misstates the one new element of the card, which the owner is asked to approve as divergence 4.
- **Confidence:** High.
- **Suggested remedy:** Reword to match divergence 4.
- **Permission:** Advisory.

### Review Finding 6 (minor to material): the launch act has no table in the rule, and the command fails under `always-ask`
- **Source:** Stage 1, charges 1 and 3. **Target:** D9 items 2 and 6; task 2b.3; 2b.1.
- **Evidence:**
  - `K/framework.md:2029-2031`: "Who approves which launch" holds no table. The table is only in `session-ops.mjs:23-31`. "A new row in the table of owner acts (`sessions.launches` …)" names text that does not exist.
  - `session-ops.mjs:38-41`: under `always-ask` a `--covered-by` start is refused. D9's command uses only `--covered-by`. v1's own sentence (row 13) keeps the separate launch question for that policy.
- **Effect:** Task 2b.3 has an unclear edit and trace row. On a project set to `always-ask`, the hand-on is refused with no stated path.
- **Confidence:** High. T's setting was not read.
- **Suggested remedy:** Say the row is in `LAUNCH_ACTS` only, or name the sentence added to the rule. State that under `always-ask` the owner's yes is passed as `--approval`. Add a case.
- **Permission:** Advisory.

### Review Finding 7 (minor): committing another session's drafts is a new behaviour that is unlisted and loosely specified
- **Source:** Stage 1, charge 3. **Target:** D9 item 3; divergence list.
- **Evidence:** `route.mjs:54` commits a follow-up draft only when it is the caller's own. D9 widens this to "the change's planner session's drafts". The route finds the planner through `find(label.target).planner` (`complete-route.mjs:83`), which is null when no planner, or more than one, is open (`session.mjs:126-127`). `route.mjs:49` also requires the draft to be in the change's worktree; D9 does not mention it.
- **Effect:** If the planner was replaced or closed, the owner's follow-up answers are silently left uncommitted. The report line "of this session" (`complete-route.mjs:54`) becomes inaccurate.
- **Confidence:** Medium.
- **Suggested remedy:** Define the rule, for example drafts whose session is any planner session of the change. List it as a divergence or class it under a named pattern. Update the report line.
- **Permission:** Advisory.

### Review Finding 8 (minor): waiting in the turn contradicts unchanged `sessions.waiting`
- **Source:** Stage 1, charge 4. **Target:** D9 item 2 "Waiting".
- **Evidence:** `K/framework.md:2096`: the short-session paragraph is "for a session that a delegate step started". "A long session: end your turn" covers "a session started for a whole action". D9 says the hand-on is not a delegate step and the worker runs the rest of an action.
- **Effect:** The cited paragraph does not cover the case, and the neighbouring one points the other way. The choice affects D15's turn limits in the live run.
- **Suggested remedy:** Amend the rule by one clause, or state the reading in D9 and list it.
- **Permission:** Advisory.

### Review Finding 9 (minor): remaining stale or inconsistent text
- **Source:** Stage 1, charge 4.
- `design.md` D6, fifth bullet, lists the rules D9 changes without `sessions.launches`.
- `proposal.md` "Files" omits `lib/session-ops.mjs`, `lib/route.mjs`, rule `sessions.launches` and `docs/card-weight.md`. It names `lib/render.mjs`, which D9 item 7 and task 2b.2 do not.
- `design.md` D2 ("the planner reads the route there"; "run `./osgk change.complete … --route archived --approval`") and D5 case 7 describe a command that D9 item 7 refuses in a planner session. Only D9 item 4 says the worker runs it.
- `design.md` Risks: "reviewed … in Plan Review round 4".
- D9 item 7 lists `STARTERS` (`session.mjs:90`) without saying why. In shape B the planner makes no commit after the start, so `Osgk-Started` would not be written for the worker.
- D9 item 7 does not say whether a worker session may take `not accepted`, or what the worker's run block says about step 1, whose card text still reads "Stop: always".
- **Permission:** Advisory.

## Limitations

- Nothing was run: `check-*`, `trace.mjs check`, `render.mjs --sizes`, `openspec validate` and the practice archive are unverified. Whether the added `owner-acceptance` text fits the card budget is unknown.
- Files were read from the working tree; that it equals `0dce0813` was not confirmed with Git.
- `R` and `T` were not readable: the budget count of 16, T's `launch-approval` setting, whether T declares a pre-integration check, and `u-l1`'s records are unchecked.
- Not read: `K/bin/lib/integrate.mjs`, `publish.mjs`, the `startEffects` part of `session.mjs`, `session.mjs:158-225`, `action.mjs:195-340` and `:475-765`, the schema document, the trace tables, `docs/placement-model.md`, `K/README.md`, and most of `check-complete.mjs`. RF2 rests on `complete-route.mjs` and the part of case 8 that was read.
- `A/driver.mjs` was read only through a search listing. What `driver end` writes and where (RF4) is inferred from line 606.
- Where the planner's `osgk follow-up` answers land (the worktree or the primary checkout) was not traced. `route.mjs:49` takes only drafts in the change's worktree.
- Whether the schema fixes the `Osgk-Session` value to `planner` was not checked.
- Audit rows 1–10 were not rechecked this round. Row 11's "N2 items 1 and 5" attribution was not verified. v1 files were read at this checkout, not at `main@c2c5c5aa8`.
- No recorded owner approval of divergences 1–5 was found in `plan-review.md`: round 5's "ok" approves the round only. D9 requires that approval before execution resumes.
- The search for other kit text that places completion in the planner covered `K/framework.md`, `K/README.md`, `K/docs/` and `K/templates/` by one pattern. "Not found" is not proof of absence.