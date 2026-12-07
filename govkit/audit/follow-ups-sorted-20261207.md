# Open follow-ups sorted (2026-12-07)

Read-only research. Checked against main at 3d4d56617 and the plan of `profiles` on branch change/profiles. 98 follow-ups: 93 open, 5 offered.

## A. Delivered

- the-delivery-check-records-only-the-tail-20261206 · A failing project check keeps every `not ok` line · deliver.mjs:31-37; commit bd9ce98cb (2026-12-06); TESTING.md "Failure reporting"
- the-delivery-check-lists-as-unplanned-th-20261206 · Files a merge of main brought in are no longer listed unplanned · deliver.mjs:~170 `ownFiles` (only the change's own edits); commit bd9ce98cb
- completion-s-not-accepted-route-refuses-20261206 · "Not accepted" now takes the owner's reasons written as open lines · action.mjs:904 (name !== 'not accepted'); commit bd9ce98cb
- after-a-delivery-finding-adding-a-task-r-20261206 · Refusal after adding a task now says what to do from planning · action.mjs:185 (plan-moved: "This session is in planning: …"); commit bd9ce98cb
- a-task-worker-writes-an-outcome-word-the-20261206 · Fixed outcome words shown in the draft and the worker's packet · commit bd9ce98cb ("a field with fixed words shows them in the draft and in the worker's packet")
- a-project-cannot-choose-its-own-models-w-20261206 · A project names its own models in govkit.yaml · config.mjs:13 (`models` key); install-and-update.md:160 "Choosing models"; change model-selection
- model-selection-at-host-project-and-chan-20261206 · Models chosen at host, project, change and one hand-over · models.mjs:18 LEVELS; capabilities/model-selection.md R1; change model-selection
- the-execute-card-and-the-testing-standar-20261205 · Execute card and testing standard now say the same about planned tests · execute.md:22-23 against testing.md:20 ("changed afterwards only by a plan correction"); commit 940db06f3
- once-work-starts-on-a-change-the-plannin-20261205 · Planning session renamed for the change at start and at open · commit cb5d4af64 ("renamed 'planning · <change>' at start and at open"); Paseo cannot move a running agent
- one-change-made-two-paseo-workspaces-of-20261204 · One change now makes one workspace, reused at open · commit cb5d4af64 ("a change has one workspace"; research uses the planner's workspace before open)
- execution-is-slow-because-the-tests-a-ta-20261204 · Test files split, time target and budgets set, proofs name single tests · commits fd81684ec (230→160 s), 39f097ed4 (limit warns); tests/TESTING.md budgets 60 s/180 s; worker.md:24
- completion-lists-what-is-left-behind-20261204 · Completion lists what it removed and what it kept, workspaces included · complete.mjs:366-381 `removeChange` (kept list, archives workspaces) and :398-401 output
- record-submit-still-lists-tests-and-docu-20261207 · Record submit no longer lists Tests/Documentation rows for a simple plan · record-cmd.mjs:527 filter by `dueBlocksOf`; commit 372ef5080 (plan levels)

## B. Will be delivered by `profiles`

- when-the-session-that-takes-in-a-request-20261207 · One-way hand-over of planning to a full planner · profiles tasks 6.4 (`govkit hand --unit planning --brief`) and 7.5 (rule 6 exception); scenario "One planner"
- setting-a-model-for-one-task-takes-the-p-20261207 · A task's model chosen by the plan, not by planner words as owner words · profiles task 3 (`Profile: <name>: <reason>` line); `models set --owner` stays for owner choices only
- tasks-that-write-cards-rules-the-constit-20261205 · Tasks writing cards/rules/documents go to a named strong profile · profiles tasks 3.3 and 7.6 (AGENTS.md names profiles for judgment and final wording); tasks 7 and 8 themselves name Fable 5.2
- a-later-item-on-model-selection-and-cont-20261204 · Criteria for context versus fresh worker, and a model for each role · criteria already in rules/ratings.md:100-110 and execution R1 (940db06f3); model per role: profiles tasks 2 and 4

## C. Overtaken

None found. I saw no later owner decision or design that makes an open follow-up moot. (Two come close: the "constitution" follow-up now concerns design.md and rules/always.md, kept in E; the move follow-ups lose value once the fifth project has moved, kept in E with that trigger.)

## D. Duplicate or part of another

- a-reviewer-or-a-worker-always-returns-to-20261207 · keep session-orchestration-one-strategy-sessi-20261207 · Adds the proposed requirement wording (no turn ends between a hand-over and its return except at a named stop) and the owner's quote; execution R6 today only says a worker returns.
- a-change-and-all-its-sessions-sit-in-one-20261206 · keep session-orchestration-one-strategy-sessi-20261207 · Mostly delivered by cb5d4af64 (independent, role-first titles, rename); adds the open question whether the planner's workspace is renamed for the change.
- a-change-s-workspace-is-made-at-its-firs-20261207 · keep session-orchestration-one-strategy-sessi-20261207 · Adds the mechanism: make the change's workspace at the first hand-over (or at start of planning when a name is given), and open reuses it.
- the-scratch-trial-has-no-written-method-20261207 · keep the-scratch-trial-becomes-a-tool-one-com-20261207 · Adds the Paseo-run set-up (workspace of its own, own XDG_CONFIG_HOME, archive afterwards) that profiles task 9.1 does by hand.
- the-cost-of-a-planning-that-was-handed-o-20261207 · keep a-session-s-use-is-recorded-under-one-mo-20261207 · Adds the detail that `usage0.ref` keeps the first session's reading and the report compares only the same agent.
- a-review-packet-carries-only-the-researc-20261207 · keep the-packet-for-a-plan-review-prints-a-re-20261206 · Adds the converse: a wrong number leaves the right entry out of the packet silently.
- a-plan-s-research-relied-on-can-cite-an-20261207 · keep the-packet-for-a-plan-review-prints-a-re-20261206 · Adds a concrete case (#23 cited, #26 meant, in plan risky-effects-and-hold).
- tasks-that-make-what-a-person-reads-or-u-20261207 · keep work-whose-result-a-person-reads-or-uses-20261206 · Adds the execution side: a profile beyond the six for a model that can see, stronger models, a person's review of mock-ups; it names the other as its partner.

## E. Still wanted

Format: id · summary · evidence · capability · objectives · size · changes a requirement

- the-one-ask-for-simple-work-is-long-for-20261207 · Simple-work ask is long and repeats itself · the owner's own words; composed ask of plan levels; `simpleShown` unchanged since levels · owner-approvals · Owner's time · medium · requirement: no
- after-the-owner-s-feedback-on-an-ask-the-20261207 · After feedback, the next ask shows only what changed · not seen in action.mjs/planning card; profiles plan shows three full repeats · owner-approvals · Owner's time · medium · requirement: maybe (R1 summary, R3 the minimum is shown)
- the-first-look-takes-one-reason-for-all-20261207 · First look gives one reason for three ratings · level.mjs:119-128 `setFirstLook` still one `reason` for all three · proportion · Owner's time, Outcome · small · requirement: no
- what-the-agent-says-to-the-owner-at-the-20261207 · Agent's words at the simple ask are not compared with the shown text · no comparison found in action.mjs (approved-is-shown covers the draft, not the chat) · owner-approvals · Outcome · medium · requirement: maybe (R6)
- a-plan-s-scenario-table-needs-a-row-for-20261207 · Scenario table lists every unchanged scenario; carries nothing · govkit/records/plan.md "How each scenario is shown" unchanged · planning · Owner's time, Cost · small · requirement: maybe (R11)
- the-re-check-line-of-a-revised-meaning-n-20261207 · Re-check line should name what a revision adds beyond findings · rules/ratings.md:88 and findings.md:36 do not ask for it · owner-approvals · Outcome · small · requirement: no
- a-change-to-the-constitution-that-the-re-20261205 · Unnamed change to a governing text is its own ask line; owner's suggestion filed, not offered back · no text in cards/rules (the "constitution" is now design.md and rules/always.md); follow-ups.md silent · owner-approvals · Owner's time · small · requirement: no
- count-how-often-a-plan-review-sends-an-a-20261207 · Count how often plan review sends an approved plan back for a second yes · no such count in measure.mjs · owner-approvals · Self-improvement, Owner's time · small · requirement: no
- the-planning-card-s-also-at-this-stop-li-20261207 · Card line "Also at this stop:" prints as broken text · planning.md:106 and printed card step 12 (first line dropped) · planning · Outcome · small · requirement: no
- the-options-line-of-a-card-step-is-not-c-20261207 · Options line not checked against the choices the Ask text offers · check-cards/framework.mjs has no such check; the approve-meaning drift itself is fixed (planning.md:144 now lists four) · records · Outcome · small · requirement: no
- the-when-line-prints-under-a-step-on-the-20261207 · The `When:` line prints under a step: noise · framework.mjs:201-210 `stepLines` prints every part, `When` included · planning · Owner's time · small · requirement: no
- the-card-line-not-due-for-this-work-left-20261207 · "Not due … simple path" line printed before any plan exists · render.mjs:88 · planning · Outcome · small · requirement: no
- the-agent-writes-a-placeholder-looking-s-20261207 · Template `summary: <…>` placeholder makes agents rewrite with sed · records/header.md line 10 and plan-ledger.md:16 still carry angle brackets · records · Cost, Owner's time · small · requirement: no
- on-the-simple-path-the-plan-draft-s-task-20261207 · Simple path task `Where:` placeholder offers `here`, which is refused · records/plan.md:179-185 unchanged · planning · Cost · small · requirement: no
- stale-texts-after-levels-the-where-here-20261207 · Four texts left untrue after levels (Where here, count, reviewer model, R2) · AGENTS.md:239 "ten capabilities" (11 files); plan.md:179; ratings.md:107 (profiles 7.4 rewrites that sentence); review.md R2 "at any level" · planning · Outcome · small · requirement: maybe (review R2 text)
- two-small-faults-from-the-fourth-scratch-20261207 · no-such-item right after drafting gives no hint; simple report repeats "task 1: task 1" · action.mjs:1227 message names no next step; the repeated line not located · planning · Outcome · small · requirement: no
- govkit-level-could-say-when-a-first-look-20261207 · `govkit level` should say planning is started again on the simple path · level.mjs:128 output says nothing of it · planning · Owner's time · small · requirement: no
- a-govkit-level-change-by-the-owner-after-20261207 · Owner's level change after the check refuses the route; say so · action.mjs ratings fingerprint covers owner changes; no text says it · planning · Outcome · small · requirement: no
- the-ratings-rule-gives-no-anchor-for-mid-20261207 · Ratings rule has no anchor for middle/high on each risk question · rules/ratings.md:15-29 anchors "low" only · proportion · Outcome · small · requirement: maybe (R1)
- the-meaning-stage-steps-print-only-after-20261204 · Meaning-stage steps print only after `govkit open` · render.mjs:76 `split.cut`; for simple work `oneProcedure` (action.mjs:479) covers part · planning · Outcome · medium · requirement: no
- a-way-for-a-scratch-project-to-be-given-20261207 · First change in a fresh install needs an extra purpose approval · no way to seed a purpose without a plan found in items.mjs/install.mjs · planning · Owner's time · medium · requirement: maybe (planning R7)
- session-orchestration-one-strategy-sessi-20261207 · One strategy session, one planner session per change in its workspace, non-blocking hand-over · no code for it; profiles builds only the one-way hand-on (6.4); umbrella of the sessions follow-ups · execution · Owner's time, Cost · large · requirement: yes
- a-long-wait-for-the-owner-s-acceptance-e-20261204 · Long wait for acceptance expires the cache; re-bills the context · no card text on a fresh completion session; cache only noted at docs/completion.md:151 · completion · Cost · small · requirement: no
- a-delivered-task-is-handed-again-wheneve-20261207 · A delivered task is handed again when a later task changes a file it reads · deliver.mjs:105-118 `deliveredTasks` compares the whole code tree · execution · Cost · medium · requirement: no
- execute-says-nothing-is-left-to-hand-whe-20261206 · Execute says nothing to hand after a delivery finding settled "corrected" · deliveredTasks keyed on evidence plus unchanged code; no finding check seen · execution · Outcome · small · requirement: no
- restarting-an-action-on-an-open-change-d-20261207 · Restarting an action drops the owner's recorded yes · action.mjs ~408/457 (record rebuilt without `approved`); filed 2026-12-07, owner: "series defect"; not in the profiles plan · owner-approvals · Owner's time, Outcome · medium · requirement: no
- a-model-named-for-one-hand-over-is-recor-20261206 · A model named for one hand-over is recorded without owner's words · models.mjs:119 hand-over layer takes no `--owner` · model-selection · Outcome · small · requirement: maybe (model-selection R1)
- a-worker-s-packet-says-to-run-only-the-n-20261207 · Packet must say: run only the task's named tests · worker.md:24 says it (since 940db06f3) yet three levels workers ran the suite; the packet text is not shown to say it · execution · Cost · small · requirement: no
- the-check-before-the-merge-reuses-a-full-20261207 · Check before merge should reuse a run made by hand on the same code · complete.mjs:306-312 reuses the delivery review's and the route's own pass only (940db06f3) · completion · Cost · medium · requirement: no
- a-handed-worker-commits-nothing-and-a-ro-20261204 · Tests cannot be committed before the code they prove · testing.md:20 "committed before the code it proves" still stands; execution R6 · execution · Outcome · small · requirement: maybe (execution R6 or the standard)
- case-tests-pin-prose-headings-of-rules-t-20261207 · Case tests pin prose headings of rules · tests/govkit/render.test.mjs "whole: every template and every rule in full"; testing.md "Text assertions" · records · Cost, Outcome · small · requirement: no
- a-project-s-slow-lane-runs-apart-from-th-20261206 · Slow lane runs apart on the home laptop via remote-test, recorded · TESTING.md lanes: slow lane = scratch trial by hand; no launcher for it · execution · Cost, Self-improvement · large · requirement: maybe
- the-project-settings-reader-has-no-test-20261206 · Settings reader (`parseConfig`) has no test of its own · only two uses (integrate.test.mjs:71, models.test.mjs:81); the dozen refusals not pinned · distribution · Outcome · small · requirement: no
- the-planner-is-shown-for-each-file-a-tas-20261207 · Planner is shown the tests that pin each file a task changes · no such input in inputs.mjs or planning card · planning · Outcome, Cost · medium · requirement: no
- a-plan-in-govkit-whose-simple-path-was-r-20261207 · No test pins the raise-then-review packet for a raised simple plan · no test found for the case in tests/govkit · review · Outcome · small · requirement: no
- project-check-runs-without-installed-dep-20261207 · Say the project check runs without installed dependencies · no text in docs/completion.md, install-and-update.md or the move skill · distribution · Outcome · small · requirement: no
- the-scratch-trial-becomes-a-tool-one-com-20261207 · One command builds the scratch project; method ships with the kit · tests/scratch-trial/README.md by hand; live-check.md "not yet tried" · new (a standard/tool) · Self-improvement, Cost · medium · requirement: no
- the-live-check-has-no-fixed-default-mode-20261206 · Live check has no fixed default model · config/model-roles.yaml:42-46 still names DeepSeek Flash; profiles plan keeps it outside the profiles · model-selection · Outcome · small · requirement: no
- a-code-design-standard-ownership-of-stat-20261207 · A code design standard (ownership, interfaces, size triggers, change size) · no code standard in govkit; old-roadmaps-review B3/C · new (a standard) · Outcome, Self-improvement · large · requirement: no (a standard); overlaps Reach
- a-refactoring-path-measure-existing-test-20261207 · A refactoring path: measure, cap targets, fix safely, re-check · none in govkit; old-roadmaps-review D; candidate project-defined process · new / project-processes · Self-improvement, Cost · large · requirement: yes
- work-whose-result-a-person-reads-or-uses-20261206 · Work a person reads or uses is planned and proved for that person · not in proportion.md/planning card; profiles lists it as left out · proportion / planning · Outcome · large · requirement: yes
- a-capability-for-strategy-deciding-what-20261207 · A capability for deciding what to work on and in what order · no strategy capability in capabilities/; `govkit items` lists only · new capability · Owner's time, Cost · large · requirement: yes
- show-the-wanted-items-as-one-dependency-20261205 · Show wanted items as one dependency graph · items.mjs:169 prints one line each with "depends on"; no tree · planning · Owner's time · small · requirement: no
- a-wanted-item-is-the-first-section-of-it-20261207 · A wanted item becomes the first section of its plan · items.md and plan.md still separate records · planning · Cost, Owner's time · large · requirement: yes
- a-capability-for-self-improvement-the-pr-20261207 · A capability for self-improvement: learning becomes follow-ups · no such capability in capabilities/; fourth objective only in AGENTS.md · new capability · Self-improvement · large · requirement: yes
- follow-up-add-warns-about-similar-follow-20261206 · Follow-up add warns about similar ones; one can take more evidence · follow-up.mjs usage has no similarity check or note command · planning · Self-improvement, Owner's time · medium · requirement: maybe (planning R5)
- govkit-trace-md-and-govkit-needs-md-are-20261207 · trace.md and needs.md are hand-kept; nothing checks them · no check in check-cards.mjs · records · Self-improvement, Outcome · medium · requirement: no
- the-cost-measure-gives-a-change-s-own-sh-20261207 · Cost measure counts earlier sessions and misses unstarted ones · measure.mjs reads sessions from ledger and hand records only · completion · Self-improvement · medium · requirement: maybe (completion R5)
- test-the-profile-rules-by-replaying-fini-20261207 · Test the profile rules by replaying finished work on two profiles · profiles plan "Not included" keeps it as a follow-up · model-selection · Self-improvement, Cost · medium · requirement: no
- when-risk-is-rated-high-the-plan-s-revie-20261207 · High risk moves the plan reviewer one profile up · profiles plan "Not included: Risk moving the reviewer up" · model-selection · Outcome · small · requirement: yes (the profiles requirement)
- a-relative-xdg-config-home-is-silently-i-20261206 · `govkit models` does not say which host file it read · models.mjs:27 `hostFile`, :141 listing names levels only · model-selection · Outcome · small · requirement: no
- a-session-s-use-is-recorded-under-one-mo-20261207 · Session use recorded under one model/agent for a whole action · action.mjs `usageTrailers`, `usage0`; profiles Risks accepts it · records · Self-improvement · medium · requirement: no
- govkit-models-and-the-session-reading-de-20261207 · No contract test against real `paseo inspect` keys (Model, Thinking) · launch.mjs `sessionNow`; profiles task 5.5 tests only a stub · model-selection · Outcome · small · requirement: no
- the-review-entry-s-sections-for-a-delive-20261207 · `holdsOf` is exported and returns requirement-text false: easy to misuse · plan.mjs:616 export; used at action.mjs:333 · records · Outcome · small · requirement: no
- the-plan-check-in-record-submit-record-c-20261207 · Plan check in `record submit` still asks a raised short plan for new-path sections · record-cmd.mjs:524 has no `raised`; action.mjs:1153 does · planning · Outcome · small · requirement: no
- the-guide-what-every-record-asks-has-no-20261207 · No generator for the guide "what every record asks" · no script in govkit/bin or tests · records · Cost · small · requirement: no
- make-the-record-check-s-rows-plangap-ana-20261207 · Record check rows should name the Risk/Openness/Reach lines · record-cmd.mjs:495-503 `planGap` falls to "(the draft)" · planning · Outcome · small · requirement: no
- one-call-that-answers-several-sections-o-20261205 · One call that answers several sections of a record · record-cmd.mjs `--section` takes one; owner: decide after second measured change · records · Cost, Owner's time · medium · requirement: no
- research-entries-are-numbered-when-writt-20261206 · Research entries are numbered when written; two changes clash · plans/projects-stay-current cites #15/#16, held as 16/17 · research · Outcome · medium · requirement: maybe (research R2)
- a-research-report-does-not-close-the-que-20261206 · A research report does not close the questions it answers · records branch research.md entries 10-13 · research · Outcome · small · requirement: no
- the-packet-for-a-plan-review-prints-a-re-20261206 · Plan-review packet prints a research entry without checking it concerns the plan · no concerns check in hand.mjs/inputs.mjs (grep "concerns" finds none) · review · Outcome · small · requirement: no
- follow-ups-filed-by-the-move-are-labelle-20261207 · Follow-ups the move files are labelled "direct work" · move.mjs:~600 `seenIn: 'direct work'` · distribution · Self-improvement · small · requirement: no
- a-follow-up-filed-from-a-project-the-lis-20261206 · List line of a project-filed follow-up omits the project; message says acceptance · follow-up.mjs:143 and :226 · planning · Owner's time · small · requirement: no
- windows-change-approval-does-not-recogni-20261207 · Windows approval does not recognise govkit plans; kit text should say so · paseo-remote-exec follow-up make-change-approval-recognise-a-govkit… is open; kit text names no such caveat · distribution · Owner's time · small · requirement: no
- a-host-level-publication-setting-that-pr-20261207 · A host-level publication setting projects inherit · config.mjs reads `publication` from govkit.yaml only · completion · Owner's time · medium · requirement: maybe (distribution R4 / completion R1)
- when-the-fifth-project-has-moved-from-th-20261206 · Remove the move skill, its tests and requirement after the fifth project moved · moved so far: paseo-remote-exec, test-offload (2 of 5); adr-delivery, adr-production, dagster-etl, osgk-decision-tests, alpha-notes still old · distribution · Cost · small · requirement: yes (distribution R5)
- the-move-s-survey-could-list-every-place-20261206 · Move survey should find old-kit names in capitals (OSGK_…) · move.mjs:162 PATH_RE finds paths (done); no capitals search · distribution · Outcome · small · requirement: no
- the-move-from-the-old-kit-carries-a-proj-20261206 · The move carries a project's old model choices into govkit.yaml · move.mjs has no model-roles handling · distribution · Outcome · small · requirement: no
- git-store-mjs-and-install-mjs-now-import-20261206 · git-store.mjs and install.mjs import each other · git-store.mjs:8 and install.mjs:15 · distribution · Outcome · small · requirement: no
- finish-gives-no-account-of-what-it-alrea-20261206 · `finish` gives no account of what it did when a later step fails · move.mjs:577-628 · distribution · Owner's time · small · requirement: no
- an-update-skips-a-project-whose-main-che-20261206 · An update skips a project whose main checkout has a running agent · install.mjs:320-332 checks agents only for changes with a worktree · distribution · Outcome · small · requirement: maybe (distribution R6)
- hand-over-and-cost-recording-work-only-u-20261204 · Hand-over and cost recording work only under Paseo or pi · launch.mjs starts Paseo or pi only; usage only under PASEO_AGENT_ID · execution · Outcome · large · requirement: maybe

## F. Cannot tell

- small-robustness-defects-found-by-readin-20261204 · Five defects: CRLF and hand-wait wording fixed; three unchecked · CRLF: records.mjs:48; hand wait: bd9ce98cb. Need to reproduce: a `---` line in follow-up text, planning on a detached HEAD, project check read from the change's own tree (needs running code).

## Themes of the E list

### 1. Shorter asks and outputs to the owner
- the-one-ask-for-simple-work-is-long-for-20261207 · Simple-work ask is long and repeats itself
- after-the-owner-s-feedback-on-an-ask-the-20261207 · After feedback, the next ask shows only what changed
- the-first-look-takes-one-reason-for-all-20261207 · First look gives one reason for three ratings
- what-the-agent-says-to-the-owner-at-the-20261207 · Agent's words at the simple ask are not compared with the shown text
- a-plan-s-scenario-table-needs-a-row-for-20261207 · Scenario table lists every unchanged scenario; carries nothing
- the-re-check-line-of-a-revised-meaning-n-20261207 · Re-check line should name what a revision adds beyond findings
- a-change-to-the-constitution-that-the-re-20261205 · Unnamed change to a governing text is its own ask line; owner's suggestion filed, not offered back

### 2. Card, template and message faults that trip agents
- the-planning-card-s-also-at-this-stop-li-20261207 · Card line "Also at this stop:" prints as broken text
- the-options-line-of-a-card-step-is-not-c-20261207 · Options line not checked against the choices the Ask text offers
- the-when-line-prints-under-a-step-on-the-20261207 · The `When:` line prints under a step: noise
- the-card-line-not-due-for-this-work-left-20261207 · "Not due … simple path" line printed before any plan exists
- the-agent-writes-a-placeholder-looking-s-20261207 · Template `summary: <…>` placeholder makes agents rewrite with sed
- on-the-simple-path-the-plan-draft-s-task-20261207 · Simple path task `Where:` placeholder offers `here`, which is refused
- stale-texts-after-levels-the-where-here-20261207 · Four texts left untrue after levels (Where here, count, reviewer model, R2)
- two-small-faults-from-the-fourth-scratch-20261207 · no-such-item right after drafting gives no hint; simple report repeats "task 1: task 1"
- govkit-level-could-say-when-a-first-look-20261207 · `govkit level` should say planning is started again on the simple path
- a-govkit-level-change-by-the-owner-after-20261207 · Owner's level change after the check refuses the route; say so
- the-ratings-rule-gives-no-anchor-for-mid-20261207 · Ratings rule has no anchor for middle/high on each risk question
- the-meaning-stage-steps-print-only-after-20261204 · Meaning-stage steps print only after `govkit open`
- a-way-for-a-scratch-project-to-be-given-20261207 · First change in a fresh install needs an extra purpose approval

### 3. Sessions, workspaces and hand-overs
- session-orchestration-one-strategy-sessi-20261207 · One strategy session, one planner session per change in its workspace, non-blocking hand-over
- a-long-wait-for-the-owner-s-acceptance-e-20261204 · Long wait for acceptance expires the cache; re-bills the context

### 4. The owner's yes: recording, reuse, restarts
- restarting-an-action-on-an-open-change-d-20261207 · Restarting an action drops the owner's recorded yes
- a-model-named-for-one-hand-over-is-recor-20261206 · A model named for one hand-over is recorded without owner's words

### 5. Testing and checks
- a-delivered-task-is-handed-again-wheneve-20261207 · A delivered task is handed again when a later task changes a file it reads
- execute-says-nothing-is-left-to-hand-whe-20261206 · Execute says nothing to hand after a delivery finding settled "corrected"
- a-worker-s-packet-says-to-run-only-the-n-20261207 · Packet must say: run only the task's named tests
- the-check-before-the-merge-reuses-a-full-20261207 · Check before merge should reuse a run made by hand on the same code
- a-handed-worker-commits-nothing-and-a-ro-20261204 · Tests cannot be committed before the code they prove
- case-tests-pin-prose-headings-of-rules-t-20261207 · Case tests pin prose headings of rules
- a-project-s-slow-lane-runs-apart-from-th-20261206 · Slow lane runs apart on the home laptop via remote-test, recorded
- the-project-settings-reader-has-no-test-20261206 · Settings reader (`parseConfig`) has no test of its own
- the-planner-is-shown-for-each-file-a-tas-20261207 · Planner is shown the tests that pin each file a task changes
- a-plan-in-govkit-whose-simple-path-was-r-20261207 · No test pins the raise-then-review packet for a raised simple plan

### 6. Standards and other processes (code design, refactoring, live check, human-facing work)
- the-scratch-trial-becomes-a-tool-one-com-20261207 · One command builds the scratch project; method ships with the kit
- the-live-check-has-no-fixed-default-mode-20261206 · Live check has no fixed default model
- a-code-design-standard-ownership-of-stat-20261207 · A code design standard (ownership, interfaces, size triggers, change size)
- a-refactoring-path-measure-existing-test-20261207 · A refactoring path: measure, cap targets, fix safely, re-check
- work-whose-result-a-person-reads-or-uses-20261206 · Work a person reads or uses is planned and proved for that person

### 7. Strategy and sequencing of the wanted items
- a-capability-for-strategy-deciding-what-20261207 · A capability for deciding what to work on and in what order
- show-the-wanted-items-as-one-dependency-20261205 · Show wanted items as one dependency graph
- a-wanted-item-is-the-first-section-of-it-20261207 · A wanted item becomes the first section of its plan

### 8. Self-improvement and learning
- count-how-often-a-plan-review-sends-an-a-20261207 · Count how often plan review sends an approved plan back for a second yes
- a-capability-for-self-improvement-the-pr-20261207 · A capability for self-improvement: learning becomes follow-ups
- follow-up-add-warns-about-similar-follow-20261206 · Follow-up add warns about similar ones; one can take more evidence
- govkit-trace-md-and-govkit-needs-md-are-20261207 · trace.md and needs.md are hand-kept; nothing checks them
- the-cost-measure-gives-a-change-s-own-sh-20261207 · Cost measure counts earlier sessions and misses unstarted ones

### 9. Model choice after profiles
- test-the-profile-rules-by-replaying-fini-20261207 · Test the profile rules by replaying finished work on two profiles
- when-risk-is-rated-high-the-plan-s-revie-20261207 · High risk moves the plan reviewer one profile up
- a-relative-xdg-config-home-is-silently-i-20261206 · `govkit models` does not say which host file it read
- a-session-s-use-is-recorded-under-one-mo-20261207 · Session use recorded under one model/agent for a whole action

### 10. Records, research citation and command ergonomics
- the-review-entry-s-sections-for-a-delive-20261207 · `holdsOf` is exported and returns requirement-text false: easy to misuse
- the-plan-check-in-record-submit-record-c-20261207 · Plan check in `record submit` still asks a raised short plan for new-path sections
- the-guide-what-every-record-asks-has-no-20261207 · No generator for the guide "what every record asks"
- make-the-record-check-s-rows-plangap-ana-20261207 · Record check rows should name the Risk/Openness/Reach lines
- one-call-that-answers-several-sections-o-20261205 · One call that answers several sections of a record
- research-entries-are-numbered-when-writt-20261206 · Research entries are numbered when written; two changes clash
- a-research-report-does-not-close-the-que-20261206 · A research report does not close the questions it answers
- the-packet-for-a-plan-review-prints-a-re-20261206 · Plan-review packet prints a research entry without checking it concerns the plan
- a-follow-up-filed-from-a-project-the-lis-20261206 · List line of a project-filed follow-up omits the project; message says acceptance

### 11. Distribution, hosted projects and the move
- project-check-runs-without-installed-dep-20261207 · Say the project check runs without installed dependencies
- follow-ups-filed-by-the-move-are-labelle-20261207 · Follow-ups the move files are labelled "direct work"
- windows-change-approval-does-not-recogni-20261207 · Windows approval does not recognise govkit plans; kit text should say so
- a-host-level-publication-setting-that-pr-20261207 · A host-level publication setting projects inherit
- when-the-fifth-project-has-moved-from-th-20261206 · Remove the move skill, its tests and requirement after the fifth project moved
- the-move-s-survey-could-list-every-place-20261206 · Move survey should find old-kit names in capitals (OSGK_…)
- the-move-from-the-old-kit-carries-a-proj-20261206 · The move carries a project's old model choices into govkit.yaml
- git-store-mjs-and-install-mjs-now-import-20261206 · git-store.mjs and install.mjs import each other
- finish-gives-no-account-of-what-it-alrea-20261206 · `finish` gives no account of what it did when a later step fails
- an-update-skips-a-project-whose-main-che-20261206 · An update skips a project whose main checkout has a running agent

### 12. Hosts other than Paseo and pi
- govkit-models-and-the-session-reading-de-20261207 · No contract test against real `paseo inspect` keys (Model, Thinking)
- hand-over-and-cost-recording-work-only-u-20261204 · Hand-over and cost recording work only under Paseo or pi

## 5. Old-roadmap candidates not recorded as follow-ups

- Distilling the testing standard: not covered. `govkit/standards/testing.md` lines 1-6 still say "Carried over whole … not yet distilled". The old measurements stay in the old kit's archive.
- The live-check standard never tried: not covered. `govkit/standards/live-check.md` says "not yet tried". The scratch trials (tests/scratch-trial/README.md) follow much of the same method but are not named as it; the follow-up on the scratch trial as a tool (E, theme 6) is the nearest.
- CI results used by a change (old 5b): not covered. `.github/workflows/check.yml` runs the check on each push to main and nothing reads its result.
- Plan fields for tests: partly covered. The plan's Tests section asks behaviour, risk, why cheapest, task (records/plan.md:142-154), and `govkit/standards/testing-guide.md` has sections for sizes, lanes and limits. The old fields for a test's size and lane are not in the plan template.
- Processor-time limits: not covered in code. Only `govkit/standards/testing-guide.md:31` holds a placeholder line for processor-second budgets; the check's time limit is wall-clock (`check.timeout`, `check.ceiling`).
- Escalation ladder and inbox (old owner-configured-models item 5): not covered; no hit in capabilities, cards, rules, docs or bin.
- Session graph and control panel (old item 7): not covered; same search. The nearest are the sessions follow-ups (E, theme 3).
- dagster-etl open test items 9 (Windows and slow-lane CI), 19 (test guidance and planning configuration), 22 (keep more tests small), 23 (etl-workbench suite): not covered by govkit. They are dagster-etl's own roadmap items. Item 19 resembles the plan's Tests section and `testing-guide.md`, item 9 resembles the slow-lane follow-up (E, theme 5). Item 22 and 23 are project work.

## 6. Hosted projects

I ran `bin/govkit follow-up list` in both folders.
- /home/ubuntu/Dev/test-offload (3 open): none is about the kit. They are about the project's own timing comment, its remote-test suite speed and its old-kit file names.
- /home/ubuntu/Dev/paseo-remote-exec (7 open): none is about the kit. The one that touches the kit is `make-change-approval-recognise-a-govkit-20261207` (the host's approval extension); the kit side of it is the E follow-up `windows-change-approval-does-not-recogni-20261207`.

## Counts per group

- A Delivered: 13
- B Will be delivered by `profiles`: 4
- C Overtaken: 0
- D Duplicate or part of another: 8 (kept: session orchestration for 3, the scratch trial tool for 1, session-use cost for 1, the plan-review packet check for 2, human-facing work for 1)
- E Still wanted: 72 (some with a part already delivered, noted in their evidence)
- F Cannot tell: 1
- Total 98 (93 open, 5 offered).

## Summary

1. All 98 sorted: 13 delivered (mostly commits bd9ce98cb, cb5d4af64, 940db06f3, fd81684ec and plan levels), 4 for `profiles`, 0 overtaken, 8 duplicates, 72 still wanted, 1 cannot tell.
2. The 8 duplicates fold into five keepers: session orchestration (3), the scratch trial tool (1), session-use cost (1), the plan-review packet citation check (2), human-facing work (1).
3. The 72 still wanted fall into 12 themes; the largest are card, template and message faults (13), testing and checks (10), distribution and the move (10) and records and research citation (9).
4. Nine are large (session orchestration, a strategy capability, a self-improvement capability, a wanted item as plan section, a refactoring path, a code design standard, human-facing work, the remote slow lane, hosts other than Paseo and pi); the one the owner called serious is "restarting an action drops the owner's yes" (medium).
5. Neither hosted project has a follow-up about the kit; the old-roadmap leftovers (distilled testing standard, CI results, processor-time limits, escalation ladder, session graph) are all uncovered and unrecorded.
