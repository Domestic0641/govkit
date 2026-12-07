# Plan ledger: profiles

---

entry: 1
kind: approval
record: plan-ledger
plan: profiles
action: planning
route: plan written
date: 2026-12-07
session: 01a251a3-e522-769a-8c3d-d91576811339
authority: approve. [to: the item and plan shown above, with the two changed scenarios, the strong planner at Opus medium, this repository's intake at Fable 5.2 low, and the Haiku against Sonnet comparison] (given at govkit open on 2026-12-07; the recorded yes was lost by a restart of planning, and the owner said to reuse these words: "yes to both. this is a series defect.")
base: fb10024f2
summary: The kit names six profiles, weakest to strongest: cheap executor, executor, normal planner, strong planner, normal architect, strong architect. Each is a model 
approved: meaning
checked: 2026-12-07T19:24:05.534Z
recorded: 2026-12-07T19:24:12.800Z

## Approved
The Meaning part of plans/profiles/plan.md as checked (fingerprint 182e037ee9c3).
## Shown to the owner
### How it will be built

- The kit names six profiles, weakest to strongest: cheap executor, executor, normal planner, strong planner, normal architect, strong architect. Each is a model and an effort. The kit ships defaults (Haiku medium, Sonnet medium, Opus low, Opus medium, Fable 5.2 low, Fable 5.2 medium), and one line in your host's settings or in a project's settings changes any of them.
- A project's settings name the profile that takes in new requests; without it, it is the strong planner. This repository names the normal architect.
- From the ratings, one rule picks the profile for each role. The planner follows openness and reach only: the normal planner when both are low or one is middle and the other low, the strong architect when both are high, the strong planner otherwise. The plan's reviewer is one profile above the planner. The delivery is checked on the planner's profile; a fresh session that checks it is at least on the strong planner, because a review at low effort misses too much.
- A task runs on the executor. The plan can put one line on a task that names another profile with a reason: the cheap executor for small mechanical work whose proof is a command that is run, the normal planner for work that needs judgment, or any other.
- Every worker and reviewer the kit starts lands on the picked model with nothing for the agent to choose. Work that has no ratings (a plan from before them, research before the first look) runs on fixed profiles: strong planner, strong architect for the plan review, executor.
- The kit compares the session that plans with the profile called for: when planning starts (against the intake profile), at the first look and whenever a rating changes. It says which profile the work calls for and which the session is on.
- A session on a weaker profile stops and asks you: change the session's model, hand the work to a new session on the right profile, or carry on. Your answer is recorded with your words as your choice of planner for that change, and no ask about what is wanted or about the plan can be put to you until it is. A session whose model matches no profile is treated the same way.
- A session on a stronger profile is told which profile the work can go to and does not stop for it. At its next ask it also offers you the cheaper planner: change the session's model, or hand the work on. One command hands the whole planning to a new session you can see, on that profile, with a brief the first session writes; the first session then steps back.
- A model you name for a role still wins over every pick, at each of the four places you can name one today. This host's own settings name a model for every role, so here nothing would be picked until those lines are replaced by the six profiles; I will ask you about that at acceptance, and change nothing on the host before.
- Asking which models a change uses lists each role with its profile, its model and effort, and what picked it: the ratings, the plan's line on a task, or your choice.
- The rule on rating work and the guide to the ratings policy say who runs on what and why; this repository's own rules name the profile for tasks that write rules and final wording in place of a model.
- One live trial on a scratch project shows a real agent being told, stopping when it is on a weaker profile, and handing on when it is on a stronger one (two runs, at most 10 dollars).
- One comparison shows where the cheap executor is enough: four small real tasks, each carried out on Haiku and on Sonnet from the same starting point, judged by whether the task's proof passes when a command runs it, by what a reading of the result finds, and by cost (at most 8 dollars; the results are thrown away). What it shows is written into the line that says when a task is mechanical, and into the policy guide.
- Left out: risk picking the planner, a separate writer for what is wanted, profiles for work a person reads or uses, any change to how you name a model yourself, and any release of the kit.

### What changes where

The settings, which is what you are most likely to correct. The kit's file, and the host's file in the same shape:

```yaml
profiles:
  cheap-executor:
    model: claude-bridge/claude-haiku-5-5
    thinking: medium
  executor:
    model: claude-bridge/claude-sonnet-5-5
    thinking: medium
  normal-planner:
    model: claude-bridge/claude-opus-5-5
    thinking: low
  strong-planner:
    model: claude-bridge/claude-opus-5-5
    thinking: medium
  normal-architect:
    model: claude-bridge/claude-fable-5-2
    thinking: low
  strong-architect:
    model: claude-bridge/claude-fable-5-2
    thinking: medium
```

A project's `govkit.yaml` (this repository's):

```yaml
intake: normal-architect
profiles:
  executor:
    thinking: high      # only what the project changes
```

A task in a plan:

```
Profile: cheap-executor: renames only, no judgment
```

| Part | Where | What changes |
|---|---|---|
| The pick | one function in `govkit/bin/lib/models.mjs` | planner: by openness and reach · plan reviewer: one above the planner, at most the strong architect · delivery reviewer: the planner's, at least the strong planner · task: executor, or the task's `Profile:` line · research: executor |
| Order of what wins | `govkit/bin/lib/models.mjs` | one hand-over's option, your choice for the change, a role named in the project, a role named for the host, then the picked profile, whose model comes from the project's `profiles`, then the host's, then the kit's |
| Which models | `govkit models <plan>` | `- plan-reviewer: normal architect · claude-bridge/claude-fable-5-2 · low · one above the planner (openness middle, reach middle)` |

### Simpler alternatives considered

- Only the settings and a table in the rule, with the agent passing the model on each hand-over: rejected, because the pick would rest on every agent reading a table right every time, and on a cheaper model that is exactly where it goes wrong; one function costs little and can be tested for every combination.
- Let the first session always carry on, with no way to hand planning on: rejected, because this repository takes requests in on an architect, so nearly all of its work would still be planned on the strongest models, which is the cost the item is for.
- Only say when a session is on a weaker profile, with nothing that refuses: rejected, because the session that would skip the stop is the weaker one; the refusal sits in the one check every ask already runs.

### Risks and assumptions

- Assumes: the launcher's record of a session gives its model and effort (checked: this session's own record gives both)
- Assumes: that record follows a change of model made inside a running session; if it does not, a session whose model was changed is handed on instead, and the task that builds the comparison finds out (not checked)
- Assumes: a new session started on a plan's name finds the first look the first session gave (checked: read in the start code, which keeps it for the same plan; not run)
- Assumes: this change is itself governed to its end by the kit as it is on the main branch, so its own workers run on the roles as set today (checked: the launcher runs the committed kit)
- Assumes: the effort the kit sets on a session reaches the model as its effort (not checked)
- Risk: simple work is planned at low effort with no plan review, and its planner checks the result in its own context at low effort, where a review misses most → the project's check and each task's proof are run by the command, not judged; a flag, high risk or size sends the check to a fresh session, which is at least the strong planner; the policy guide records this as the weakest place.
- Risk: a plan is reviewed on a weaker model than today, since a normal planner's plan goes to the strong planner → the reviewer is still fresh and one step above the planner; risk does not lower a pick; you can name a reviewer for a host, a project or a change; the policy guide records the evidence so the step can be revisited.
- Risk: the wrong profile is picked for a role without anyone noticing → every hand-over prints the model it started; the listing names what picked it; the function is tested for all nine combinations of openness and reach and for each kind of task line.
- Risk: sessions stop too often because their model matches no profile → it happens only when a model is read and is not one of the six; one answer settles it for the whole change; a host that reports nothing is not stopped.
- Risk: after the merge this host changes nothing, because its own file names every role → said in the summary; I ask at acceptance whether to replace those lines with the profiles.
- Risk: a project is updated before its owner has looked at the profiles → the defaults are the models the kit ships today for the same work, except the plan reviewer of simpler work; no release is cut by this change.
- Risk: planning handed on loses what the first session learned → the brief is required and the card says what it holds; the first look and the drafts stay in place for the new session.

### The ratings

- Risk: middle: it changes which model plans and reviews every piece of work, and a normal planner's plan is reviewed on a weaker model than today; a wrong pick shows on each hand-over and in the listing, and reverting undoes it
- Openness: high: set by the owner: openness is high because the criteria themselves are extremely undefined
- Reach: middle: a few parts that depend on each other: the model settings and their resolver, the hand-over, the start and check of planning, the plan's task block, and the texts that describe them

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
## What changed
first approval
## Follow-ups read
- when-risk-is-rated-high-the-plan-s-revie-20261207 · When risk is rated high, the plan's reviewer moves one profile up (open when the Meaning was checked)
- test-the-profile-rules-by-replaying-fini-20261207 · Test the profile rules by replaying finished plans and deliveries on two profiles and comparing what each finds, inside one rating cell (open when the Meaning was checked)
- setting-a-model-for-one-task-takes-the-p-20261207 · Setting a model for one task takes the planner's own reason, so that --owner holds only the owner's words (open when the Meaning was checked)
- the-live-check-has-no-fixed-default-mode-20261206 · The live check has no fixed default model; its model is chosen from what is being tested and the model that has been or will be used for that behaviour (open when the Meaning was checked)
- a-relative-xdg-config-home-is-silently-i-20261206 · A relative `XDG_CONFIG_HOME` is silently ignored for `$HOME` (as the task says); `govkit models` does not say which host file it read or that none was found (open when the Meaning was checked)
- a-model-named-for-one-hand-over-is-recor-20261206 · A model named for one hand-over is recorded without the owner's words (open when the Meaning was checked)

---

entry: 2
kind: plan-review
record: plan-ledger
plan: profiles
action: plan-review
route: findings
date: 2026-12-07
session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
authority: none needed
base: 4e8bafe1e
summary: Twelve open findings: the plan's reviewer for most work runs at low effort against our own replay, a session at a higher effort than any profile is stopped as "weaker", the owner's recorded answer silences the stop after a later raise, the always-on rule on one planning session is not touched, and smaller gaps in the parts, the tasks and the citations; the tasks otherwise carry the scenarios.
reviewer: independent · claude-bridge/claude-fable-5-2
level: challenge
meaning-unchanged: yes

## Read
The packet whole (commit 4e8bafe1e: the purpose and requirement R1 of model-selection, the item profiles-follow-the-ratings, research entry 23, the plan with its Meaning and Tasks). Beyond it: `govkit/bin/lib/models.mjs`, `launch.mjs`, `level.mjs`, `config.mjs` whole; the named functions in `plan.mjs`, `hand.mjs`, `action.mjs`, `framework.mjs`; `govkit/config/model-roles.yaml`, the host's `~/.config/govkit/model-roles.yaml`, `govkit.yaml`; `govkit/rules/ratings.md`, `govkit/rules/always.md` (rule 6); `tests/TESTING.md`, `tests/scratch-trial/README.md`; research entries 18, 22 and 24 on the records branch (headers, and the answers of 18 and 24); `bin/govkit follow-up list`; `paseo inspect` of this session and the models the host offers. No test was run. This session's own record says Fable 5.2 at low effort.

## Do the tasks carry the whole meaning and nothing more?
Each of the eleven scenarios has a task: the profiles, the planner, the reviewer, the delivery check, a task, the owner's choice and the listing in task 2 (with 3 and 4 for the task line and the hand-over); intake and the comparison in task 5; the stop, the offer and one planner in task 6; the live trial in task 9. Nothing in the tasks goes beyond the item except what the owner's approval names (the comparison of task 1).

Every function a Read line names exists (`profileSections`, `follows`, `FACTORS`, `parseTask`, `TASK_LABEL`, `checkPlan`, `handRun`, `tasksInputs`, `UNITS`, `usageOf`, `usage0`, `putToOwner`, `setFirstLook`, `modelsSet`, `changeChoices`, `startWorker`, `ensureWorkspace`), and so does every file. `profileSections` reads only what follows `roles:`, so a `profiles` block placed before it leaves the catalogue as it is, as task 2.1 says.

Parts affected misses two things and lists one no task changes (finding 10), and misses the always-on rule that handing planning on contradicts (finding 6). Three proofs select tests by the name pattern "profile"; no test in those files has that word in its name today, so a proof passes with no test run if the worker names the new cases otherwise, and task 5's proof leaves out the file that holds 5.6 (notes). Task 9 cannot show the hand-on with the trial's method as written (finding 9). What a session weaker than the intake profile does before the first look is not said (finding 12). The Where lines: task 9 is the slow lane the testing guide gives to the planning session; task 1 is kept here though it is not a small edit (note).

## Are the Tests and Documentation sections sound?
Tests: each line names one behaviour, the risk, the method and its task, and uses the existing apparatus (the scratch repositories of `models.test.mjs`, the stub launcher of `hand-packets.test.mjs` and `launch.test.mjs`). No large test is added; the live trial is in the slow lane with a cost bound. The everyday run was measured at about 160 s against a target of 180 s, and the section speaks only of the 60 s budget of a file (note).

Documentation: each line names the file, the reader, the kind and the point. One place that makes the same statement is not named: `govkit/docs/install-and-update.md`, "Choosing models", which tells a project and a host how to choose models (finding 11). `govkit/rules/ratings.md` also says, under the delivery review, "A fresh reviewer runs on the planner's model"; task 7.4 names only the last section (note).

## Are the stated risks true, and what was left out?
- The launcher's record gives model and effort: true. `paseo inspect` of this session gives `Model: claude-bridge/claude-fable-5-2` and `Thinking: low`; the environment gives `PI_PROVIDER`, `PI_MODEL` (without the provider) and `PI_REASONING_LEVEL`.
- The record follows a change of model inside a session: not checked, and the plan says task 5 "finds out", but no step of task 5 says to (note).
- The first look is kept for a new session: true in the code (`action.mjs`, the start keeps `firstLook` on a restart of planning before the change is open).
- This change's own workers run on today's roles: true, `bin/govkit` runs the kit on main.
- The effort reaches the model: not checked, and nothing in the plan checks it. Three pairs of profiles differ only in effort, and the one change the evidence made (Opus at medium, not low) is an effort. It is the assumption the whole pick rests on (finding 5).
- "After the merge this host changes nothing": true; the host's file names all four working roles. Haiku 5.5 is offered on this host.
- "Sessions stop too often": the limit claimed is not right. A session on a profile's model at a higher effort (Opus or Fable at high) matches no profile and is stopped as weaker (finding 3).
- Left out: the owner's recorded answer ends the comparison for the change, so a rating raised afterwards no longer stops a session that is then too weak (finding 4). Also left out: the session that is compared rates the work itself, so a weak session that rates low is never found weak; the intake profile is the only guard and it is advice. The item asks no more, so this is a note.
- Research against the repository: entry 24 covers the resolver, the hand-over, the settings and the session's record. It did not look at `govkit/rules/always.md`, whose rule 6 the hand-on changes.

## Can the tasks deliver the meaning and serve the purposes?
The tasks can deliver the pick, the settings, the listing, the stop and the offer as the Meaning states them. The Meaning serves the item's two purposes (cost, and the strongest profiles for the work that calls for them).

One requirement of the capability does not stay true as written: R1, scenario "Nothing chosen", says that with no role named the work runs on "the kit's default model and effort for that role". After this change it runs on the profile the ratings pick, whose model a host or a project may have changed with no role named. The item adds a requirement and changes none (finding 7). The other R1 scenarios hold.

## Is the research enough to judge the approach?
Mostly. Entries 23 and 24 are enough for the settings, the resolver, the executor line and the floor for the delivery check, and entry 23 is honest about its strength. Two things:

- The plan cites the entries by the wrong numbers, so this packet held entry 23 and not entry 24 (finding 1).
- The decision "What the outside evidence changed" says the evidence supports the rest or leaves it undecided. For the plan's reviewer it does not. The only evidence on reviewing a plan is our own replay (entry 18): the strongest model at medium effort raised eight of eight findings for 2.08 dollars, the same model at low five for 1.72, a mid model at medium three for 1.41. Entry 23 reads the outside studies as "low is unsafe for a review that is the gate". The pick puts the review of every strong planner's plan (five of the nine cells, and most work beyond the simple path) on Fable 5.2 at low, where the kit's default today is Fable 5.2 at medium. The floor was applied to the delivery check and not to the plan review, which is the gate (finding 2). One run each; but it is all we have, and it points one way.

## Is there a better way the plan did not list?
The three alternatives listed are rightly rejected: a table read by agents fails on the weaker model, no hand-on keeps this repository on the architects, and a stop that only speaks is skipped by the session it is for.

Not listed:
- Placing a session by the model it is on and the order of efforts (low, medium, high and above), so that the same model at a higher effort is stronger, and only a model that no profile names "cannot be placed". It needs no ranking of model families, which is what the plan rejected, and it removes the false stop of finding 3.
- A floor of medium effort for every reviewer, in place of "one profile above": the plan's reviewer is the strong planner for a normal planner's plan and the strong architect for every other. It is one rule with the delivery check's floor, and it costs about 0.36 dollars a review on the replay's figures (finding 2).
- The kit always starts the planner after the first look, so that no session need be placed on the ladder. Not better: the item asks that the intake session carries on when it fits, and the comparison is still needed to know that (note).

What would make the approach fail: the effort setting not reaching the model (finding 5); a session rating its own work low; and the host's role lines, which on this host switch the whole pick off until the owner replaces them.

## Is the plan's level right?
- Risk, middle: agreed. Reverting undoes it; the work weakens a check (a weaker reviewer for some plans), which the rule puts at middle at least; nothing published or outside the project is touched because no release is cut. The reason overstates one thing: a wrong model shows on the hand-over, but a pick that is too weak does not show at once, it shows as findings missed. That does not raise it to high by the rule's floors.
- Openness, high: agreed, and the owner set it.
- Reach, middle: too low by the rule. The work changes the one function every hand-over takes its model from and the one check every ask to the owner runs (the plan's own list says of `action.mjs` "used by: every route"), beside nine other code files that depend on each other. The rule says high "for many or for a part that everything uses" (finding 8). With openness already high it changes no step that is due under the kit as it is: the review is a challenge either way.
- The route (beyond the simple path, a fresh plan review at challenge) is right.

## What could be improved
- A review packet carries only the research entries the plan cites by number, so a wrong number silently leaves the entry out · why: this packet lacked the entry on the resolver and the session's record, and nothing said so · seen: the plan's "Research relied on" against the records branch (entries 22 to 24) · for: review
- The cost of a planning that was handed on is not counted for the new session: the start keeps the first session's reading (`usage0.ref`), and the report compares it only with the same agent · why: the cost report of a handed-on change will be short · seen: `govkit/bin/lib/action.mjs` near the `usage0` lines · for: records

## Findings
- [corrected] "Research relied on" cites the entries by the wrong numbers: what it says of `#23` is entry 24 (the resolver and the session's record), what it says of `#22` is entry 23 (the evidence), and entry 22 is the question, not a report · evidence: `git show records:research.md`, the headers and summaries of entries 22, 23 and 24; the packet held entry 23 only · touches: meaning · why: Research relied on now cites entries 24, 23 and 18, each for what it says
- [corrected] The plan's reviewer for a strong planner's plan runs at low effort (the normal architect, Fable 5.2 low), against the only evidence we have on plan review: the same model raised eight of eight findings at medium and five at low, and entry 23 calls low unsafe for a review that is the gate. The decision "What the outside evidence changed" says the evidence supports the rest; for this cell it does not. The floor given to the delivery check should be weighed for the plan review too (for example the strong architect for every plan above a normal planner's) · evidence: research entry 18, "Plan review replay"; entry 23, section 1 "Low for reviewing"; the item's scenario "The plan's reviewer"; `govkit/config/model-roles.yaml` (plan-reviewer Fable 5.2 medium today) · touches: meaning (the reviewer said wanted items) · why: the owner said yes: the strong planner reviews a normal planner's plan and the strong architect every other; the item's scenario, the pick and the decision say so
- [corrected] A session whose model can be read and matches no profile "counts as weaker", so a session on a profile's model at a higher effort (Opus 5.5 or Fable 5.2 at high) is stopped and told it is weaker, and a session at Fable 5.2 high on low-rated work is stopped where the scenario "A session on a stronger profile" says the work does not stop. Placing by model and by the order of efforts avoids it without ranking model families · evidence: the decision "Which profile a session is on" and task 5.2, against the item's two session scenarios · touches: meaning · why: the owner said yes: a session on a profile's model at its effort or higher counts as at least that profile; new scenario Where a session stands, the decision and task 5.2
- [corrected] Once the owner's answer is recorded "the comparison is made against your choice", so a rating raised later no longer stops a session that is then weaker than the work calls for; the scenario asks the stop whenever the session is weaker than the ratings call for, and the summary promises the comparison "whenever a rating changes". The answer should hold for the profile that was called for when it was given · evidence: the decision "The stop for a weaker session", tasks 6.1 and 6.2 · touches: meaning · why: the owner said yes: an answer covers the profile called for when it was given and weaker ones; a rating raised past it stops the session again; scenario, decision, tasks 6.1 and 6.2
- [corrected] Nothing checks that the effort the kit sets reaches the model as its effort, though three pairs of profiles differ only in effort and the plan's own change to the defaults is an effort; the plan lists it as "not checked" and gives it no task. A cheap check before task 2 (the same prompt started at low and at medium through the launcher, and what the provider reports) would say whether six profiles are six · evidence: "Risks and assumptions", fifth line; research entry 23, "Also unproved" · touches: meaning (the reviewer said tasks) · why: task 1 checks first that low and medium effort reach the model, and the build stops if they do not; it is also a new decision and summary line, so the Meaning changed
- [corrected] Handing planning on contradicts the always-on rule 6 ("The session that starts `planning` for a change owns it to the end"), which every session reads; `govkit/rules/always.md` and the block rendered from it in `AGENTS.md` are in no task and not in Parts affected · evidence: `govkit/rules/always.md` lines 86 to 98; the decision "Handing the planning on"; tasks 7 and 8 · touches: meaning · why: the owner said yes: rule 6 gets the one exception; always.md and the AGENTS.md block are in Parts affected and task 7
- [corrected] Requirement R1, scenario "Nothing chosen", stops being true as written: with no role named the work will run on the profile the ratings pick, with a model the host's or the project's `profiles` may have changed, not on "the kit's default model and effort for that role". The item changes no requirement · evidence: `capabilities/model-selection.md` R1 as printed in the packet; the plan's "Order of what wins" · touches: meaning (the reviewer said wanted items) · why: the owner said yes: the item changes R1, scenario Nothing chosen, written whole
- [accepted] Reach is rated middle and is high by the rule: the work changes the resolver every hand-over uses and the check every ask runs, which are parts everything uses, beside nine other code files that depend on each other · evidence: `govkit/rules/ratings.md`, "Reach"; Parts affected (`models.mjs`, `action.mjs` "used by: every route") · touches: meaning · why: reach raised to high with govkit level; the planning session moved to the strong architect on the owner's yes
- [corrected] Task 9 cannot show what its proof names with the trial's method as written: the scratch trial sets `GOVKIT_LAUNCHER=none`, which starts no session, so no hand-on session exists to read, and the session's model can come only from the environment. The task should say which launcher the trial uses and how what it starts is cleared away · evidence: `tests/scratch-trial/README.md`, step 2; task 9.2 and its Proof · touches: meaning (the reviewer said tasks) · why: the trial runs through Paseo in its own workspace, archived afterwards; decision Proof by trial and task 9
- [corrected] Parts affected does not list `govkit/audit/` (task 9.3 adds `govkit/audit/profiles-live-trial.md`), and lists `govkit/bin/lib/inputs.mjs` as changed though no task changes it (task 5.3 puts the start of planning in `action.mjs`) · evidence: Parts affected against tasks 5 and 9 · touches: meaning · why: Parts affected lists the audit log and no longer inputs.mjs; the start of planning is in action.mjs
- [corrected] The Documentation section does not name `govkit/docs/install-and-update.md`, whose section "Choosing models" tells a project and a host how to choose models and will not know `profiles` or `intake` · evidence: `govkit/docs/install-and-update.md` lines 160 to 166; the documentation standard, point 3 · touches: tasks · why: install-and-update.md is in the Documentation section and task 8.8
- [corrected] It is not said whether a session weaker than the intake profile is stopped before the first look: the summary says the comparison is made when planning starts and that a weaker session stops, task 5.3 only "says where the session stands", and task 6.1 refuses "while the session is weaker than called for" without saying what is called for before any rating exists. A worker cannot build 6.1 without it · evidence: Executive summary, sixth and seventh bullets; tasks 5.3 and 6.1 · touches: meaning (the reviewer said tasks) · why: nothing stops before the first look: the start only says where the session stands against intake; the stop is counted from the ratings; decision and tasks 5.3 and 6.1
- [note] The proofs of tasks 4, 5 and 6 select tests by the name pattern "profile"; no test in those files has the word in its name today, so each proof passes with nothing run unless the new cases are named with it. Say so in the tasks. Task 5's proof also leaves out `tests/govkit/models.test.mjs`, where 5.6 goes · evidence: `grep` of the test names in the seven test files; the Proof lines
- [note] Task 5.1: the environment gives the provider and the model apart (`PI_PROVIDER`, `PI_MODEL` without the provider), and no step says to find out whether the launcher's record follows a change of model inside a session, which the plan says this task finds out · evidence: this session's environment; "Risks and assumptions", second line
- [note] Task 1 does not say how its eight sessions are started (the kit's hand-over hands only a plan's tasks, in the change's worktree), nor which result would change the line on mechanical work; with four pairs it is worth writing that down before the runs. Its Where line keeps it here for a reason other than the rule's (it is not a small edit; it changes no file) · evidence: task 1; `govkit/bin/lib/hand.mjs`, `UNITS`
- [note] `govkit/rules/ratings.md` also says "A fresh reviewer runs on the planner's model" under the delivery review; task 7.4 names only the section "What this does not decide" · evidence: `govkit/rules/ratings.md`, the delivery review paragraph
- [note] The everyday run was measured at about 160 s against a target of 180 s; the Tests section speaks only of a file's 60 s. The new cases on scratch repositories may take it over, which is reported and not failed · evidence: `tests/TESTING.md`, "Time target"
- [note] The open follow-up `when-the-session-that-takes-in-a-request-20261207` asks for the one-way hand-on this plan builds, and `setting-a-model-for-one-task-takes-the-p-20261207` is close to the task's Profile line; the item says "Follow-ups taken up: none" · evidence: `bin/govkit follow-up list`
- [note] Alternative not listed: the kit always starts the planner after the first look. Not better, since the item keeps the intake session when it fits and the comparison is needed for that · evidence: the item's scenario "One planner"
- [note] The session that is compared rates the work itself, so a weak session that rates low is never found weak; the intake profile is advice only. The item asks no more · evidence: `govkit/bin/lib/level.mjs`, `setFirstLook`; the scenario "Intake"

---

entry: 3
kind: approval
record: plan-ledger
plan: profiles
action: planning
route: plan written
date: 2026-12-07
session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
authority: yes [to: approve the item and plan shown before, with the changes described: changing the session's model offered first, no plan review at low effort, the changed model-selection requirement, the exception to the ownership rule, where a session stands, the answer holding for the profile called for, and the planner's own fixes; a fresh review on Fable 5.2 medium follows]
base: c026880d9
summary: The kit names six profiles, weakest to strongest: cheap executor, executor, normal planner, strong planner, normal architect, strong architect. Each is a model 
approved: revised meaning
re-check: fresh reviewer: the revision changes a requirement and goes beyond what the findings asked in one place (changing the session's model is offered first); the owner chose the next review on Fable 5.2 at medium effort
checked: 2026-12-07T19:38:57.924Z
recorded: 2026-12-07T19:39:59.292Z

## Approved
The Meaning part of plans/profiles/plan.md as checked (fingerprint 9265289550d8).
## Shown to the owner
### How it will be built

- The kit names six profiles, weakest to strongest: cheap executor, executor, normal planner, strong planner, normal architect, strong architect. Each is a model and an effort. The kit ships defaults (Haiku medium, Sonnet medium, Opus low, Opus medium, Fable 5.2 low, Fable 5.2 medium), and one line in your host's settings or in a project's settings changes any of them.
- A project's settings name the profile that takes in new requests; without it, it is the strong planner. This repository names the normal architect.
- From the ratings, one rule picks the profile for each role. The planner follows openness and reach only: the normal planner when both are low or one is middle and the other low, the strong architect when both are high, the strong planner otherwise. A plan is reviewed by the strong planner when the ratings give it to the normal planner, and by the strong architect otherwise, so no plan review runs at low effort. The delivery is checked on the planner's profile; a fresh session that checks it is at least on the strong planner, because a review at low effort misses too much.
- A task runs on the executor. The plan can put one line on a task that names another profile with a reason: the cheap executor for small mechanical work whose proof is a command that is run, the normal planner for work that needs judgment, or any other.
- Every worker and reviewer the kit starts lands on the picked model with nothing for the agent to choose. Work that has no ratings (a plan from before them, research before the first look) runs on fixed profiles: strong planner, strong architect for the plan review, executor.
- The kit compares the session that plans with the profile called for. When planning starts it says where the session stands against the intake profile, and stops nothing. At the first look and whenever a rating changes it says which profile the work calls for and which the session is on. A session on a profile's model at that effort or a higher one counts as at least that profile.
- A session on a weaker profile stops and asks you: change the session's model, hand the work to a new session on the right profile, or carry on. Your answer is recorded with your words as your choice of planner for that change, and no ask about what is wanted or about the plan can be put to you until it is. It holds for the profile called for when you gave it: if a rating is raised and a stronger profile is called for, you are asked again. A session whose model no profile names is treated as weaker.
- Changing the session's own model is offered first and recommended, because the session keeps what it has learned. The agent makes the change itself where the host lets it (Paseo does), and the kit then says which profile the session is on.
- A session on a stronger profile is told which profile the work can go to and does not stop for it. At its next ask it also offers you the cheaper planner: change the session's model, or hand the work on. One command hands the whole planning to a new session you can see, on that profile, with a brief the first session writes; the first session then steps back.
- Two texts change to stay true. The requirement that you choose each role's model says that a role you chose nothing for runs on the profile the ratings pick. The always-on rule that the session that starts planning owns the change to the end allows one exception: planning handed on with the kit's command, after which the new session owns it.
- A model you name for a role still wins over every pick, at each of the four places you can name one today. This host's own settings name a model for every role, so here nothing would be picked until those lines are replaced by the six profiles; I will ask you about that at acceptance, and change nothing on the host before.
- Asking which models a change uses lists each role with its profile, its model and effort, and what picked it: the ratings, the plan's line on a task, or your choice.
- The rule on rating work and the guide to the ratings policy say who runs on what and why; this repository's own rules name the profile for tasks that write rules and final wording in place of a model.
- Before anything is built, one small check shows that the effort the kit sets reaches the model: the same prompt started at low and at medium, and what the provider reports for each. Three pairs of profiles differ only in effort; if the effort does not arrive, the work stops and comes back to you.
- One live trial on a scratch project shows a real agent being told, stopping when it is on a weaker profile, and handing on when it is on a stronger one (two runs through Paseo in a workspace of their own, which is archived afterwards; at most 10 dollars).
- One comparison shows where the cheap executor is enough: four small real tasks, each carried out on Haiku and on Sonnet from the same starting point, judged by whether the task's proof passes when a command runs it, by what a reading of the result finds, and by cost (at most 8 dollars; the results are thrown away). What it shows is written into the line that says when a task is mechanical, and into the policy guide.
- Left out: risk picking the planner, a separate writer for what is wanted, profiles for work a person reads or uses, any change to how you name a model yourself, and any release of the kit.

### What changes where

The settings, which is what you are most likely to correct. The kit's file, and the host's file in the same shape:

```yaml
profiles:
  cheap-executor:
    model: claude-bridge/claude-haiku-5-5
    thinking: medium
  executor:
    model: claude-bridge/claude-sonnet-5-5
    thinking: medium
  normal-planner:
    model: claude-bridge/claude-opus-5-5
    thinking: low
  strong-planner:
    model: claude-bridge/claude-opus-5-5
    thinking: medium
  normal-architect:
    model: claude-bridge/claude-fable-5-2
    thinking: low
  strong-architect:
    model: claude-bridge/claude-fable-5-2
    thinking: medium
```

A project's `govkit.yaml` (this repository's):

```yaml
intake: normal-architect
profiles:
  executor:
    thinking: high      # only what the project changes
```

A task in a plan:

```
Profile: cheap-executor: renames only, no judgment
```

| Part | Where | What changes |
|---|---|---|
| The pick | one function in `govkit/bin/lib/models.mjs` | planner: by openness and reach · plan reviewer: the strong planner for a normal planner's plan, the strong architect for every other · delivery reviewer: the planner's, at least the strong planner · task: executor, or the task's `Profile:` line · research: executor |
| Order of what wins | `govkit/bin/lib/models.mjs` | one hand-over's option, your choice for the change, a role named in the project, a role named for the host, then the picked profile, whose model comes from the project's `profiles`, then the host's, then the kit's |
| Which models | `govkit models <plan>` | `- plan-reviewer: strong architect · claude-bridge/claude-fable-5-2 · medium · the plan is above a normal planner's (openness middle, reach middle)` |

### Simpler alternatives considered

- Only the settings and a table in the rule, with the agent passing the model on each hand-over: rejected, because the pick would rest on every agent reading a table right every time, and on a cheaper model that is exactly where it goes wrong; one function costs little and can be tested for every combination.
- Let the first session always carry on, with no way to hand planning on: rejected, because this repository takes requests in on an architect, so nearly all of its work would still be planned on the strongest models, which is the cost the item is for.
- Only say when a session is on a weaker profile, with nothing that refuses: rejected, because the session that would skip the stop is the weaker one; the refusal sits in the one check every ask already runs.

### Risks and assumptions

- Assumes: the launcher's record of a session gives its model and effort (checked: this session's own record gives both)
- Assumes: that record follows a change of model made inside a running session (checked: this session was changed from Opus to Fable 5.2 between two turns; Paseo's record and the session's environment both showed the new model on the next turn)
- Assumes: a new session started on a plan's name finds the first look the first session gave (checked: read in the start code, which keeps it for the same plan; not run)
- Assumes: this change is itself governed to its end by the kit as it is on the main branch, so its own workers run on the roles as set today (checked: the launcher runs the committed kit)
- Assumes: the effort the kit sets on a session reaches the model as its effort; task 1 checks it before anything is built (not checked)
- Risk: simple work is planned at low effort with no plan review, and its planner checks the result in its own context at low effort, where a review misses most → the project's check and each task's proof are run by the command, not judged; a flag, high risk or size sends the check to a fresh session, which is at least the strong planner; the policy guide records this as the weakest place.
- Risk: a normal planner's plan is reviewed on a weaker model than today (the strong planner, at medium effort) → the reviewer is still fresh, stronger than the planner and never at low effort; every other plan keeps today's reviewer; risk does not lower a pick; you can name a reviewer for a host, a project or a change; the policy guide records the evidence so the step can be revisited.
- Risk: the wrong profile is picked for a role without anyone noticing → every hand-over prints the model it started; the listing names what picked it; the function is tested for all nine combinations of openness and reach and for each kind of task line.
- Risk: sessions stop too often because their model matches no profile → it happens only when a model is read that no profile names; a higher effort never causes it; one answer settles it for the whole change; a host that reports nothing is not stopped.
- Risk: after the merge this host changes nothing, because its own file names every role → said in the summary; I ask at acceptance whether to replace those lines with the profiles.
- Risk: a project is updated before its owner has looked at the profiles → the defaults are the models the kit ships today for the same work, except the plan reviewer of a normal planner's plan; no release is cut by this change.
- Risk: planning handed on loses what the first session learned → the brief is required and the card says what it holds; the first look and the drafts stay in place for the new session.

### The ratings

- Risk: middle: it changes which model plans and reviews every piece of work, and a normal planner's plan is reviewed on a weaker model than today; a wrong pick shows on each hand-over and in the listing, and reverting undoes it
- Openness: high: set by the owner: openness is high because the criteria themselves are extremely undefined
- Reach: high: a few parts that depend on each other: the model settings and their resolver, the hand-over, the start and check of planning, the plan's task block, and the texts that describe them · raised: the plan review found it: the resolver every hand-over uses and the check every ask runs are parts everything uses

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
## What changed
Caused by the plan review's findings 2.1 to 2.12 (entry 2), and by the owner's words after the session's model was changed ("that should be standard practice"): changing the session's model is offered first.

## Follow-ups read
- when-risk-is-rated-high-the-plan-s-revie-20261207 · When risk is rated high, the plan's reviewer moves one profile up (open when the Meaning was checked)
- test-the-profile-rules-by-replaying-fini-20261207 · Test the profile rules by replaying finished plans and deliveries on two profiles and comparing what each finds, inside one rating cell (open when the Meaning was checked)
- setting-a-model-for-one-task-takes-the-p-20261207 · Setting a model for one task takes the planner's own reason, so that --owner holds only the owner's words (open when the Meaning was checked)
- the-live-check-has-no-fixed-default-mode-20261206 · The live check has no fixed default model; its model is chosen from what is being tested and the model that has been or will be used for that behaviour (open when the Meaning was checked)
- a-relative-xdg-config-home-is-silently-i-20261206 · A relative `XDG_CONFIG_HOME` is silently ignored for `$HOME` (as the task says); `govkit models` does not say which host file it read or that none was found (open when the Meaning was checked)
- a-model-named-for-one-hand-over-is-recor-20261206 · A model named for one hand-over is recorded without the owner's words (open when the Meaning was checked)

---

entry: 4
kind: plan-review
record: plan-ledger
plan: profiles
action: plan-review
route: findings
date: 2026-12-07
session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
authority: none needed
base: 5a46a7d26
summary: The twelve corrections are made and hold together, and reach high is right. Six open findings, none on what is wanted: the effort check cannot show what it claims (the session log holds the setting and a token count, and no effort reported by the provider), the offer from a stronger session is now repeated at every ask, no command is named for "run the comparison again" after a change of model, the live trial does not raise a rating though the table says it shows the second stop, the cost record names one model for a session whose model was changed and loses a handed-on planner's use, and three sentences of the Meaning are stale or miscounted.
reviewer: independent · claude-bridge/claude-fable-5-2
level: challenge
meaning-unchanged: yes

## Read
The plan at 5a46a7d26 whole, the diff from 4e8bafe1e, the item `profiles-follow-the-ratings` on the records branch (with the changed requirement R1 and the two follow-ups taken up), the headers and summaries of research entries 18, 22, 23 and 24 and entry 23's "Also unproved", and the testing and documentation standards. In the repository: `govkit/config/model-roles.yaml`, `govkit/bin/lib/models.mjs` whole, `launch.mjs` (`startWorker`, `usageOf`), `level.mjs` whole, `action.mjs` (the start record, `carryStart`, `usageTrailers`), `hand.mjs` (`UNITS`), `govkit/rules/always.md` rule 6, `govkit/rules/ratings.md`, `tests/scratch-trial/README.md`, this host's `~/.config/govkit/model-roles.yaml`, `models/profiles.yaml` on the records branch. Observed on this host: this session's environment (`PI_PROVIDER`, `PI_MODEL`, `PI_REASONING_LEVEL`, `PASEO_AGENT_ID`), `paseo inspect` of this session (Model, Thinking, LastUsage), `paseo provider models pi --json` (the order of the efforts), and the fields of this session's own pi log.

## Do the tasks carry the whole meaning and nothing more?
Each of the twelve settled findings was followed into the plan. Made as settled: the research numbers (24, 23, 18 are what the plan says of them); the plan's reviewer (summary, pick table, listing example, scenario, decision, the Tests line and task 2.1 agree); where a session stands (decision, scenario, tasks 5.1 and 5.2, the Tests line); the answer that covers a profile (decision, tasks 6.1 and 6.2, the Tests line); rule 6 (tasks 7.5 and 7.6, Parts affected); R1 (the item writes the requirement whole, eight rows in the table, task 8.5); the trial through Paseo with its clearing away (task 9); Parts affected (the audit log is in, `inputs.mjs` is out, and every file a task changes is listed or in a listed folder); `install-and-update.md` (task 8.8); nothing stops before the first look (tasks 5.3 and 6.1). Task 5.1's environment names are right: this session has `PI_PROVIDER`, `PI_MODEL` without the provider and `PI_REASONING_LEVEL`, and Paseo's record gives Model and Thinking.
Four tasks do not carry what the Meaning says: task 1.1 and its proof (finding 1), task 6.3 (finding 2), tasks 5.4 and 7.2 (finding 3), task 9.2 against the scenario table (finding 4). Task 1's Where line is now right: it changes no file and the hand-over cannot start its sessions. The proofs of tasks 4, 5 and 6 now name the new cases and task 5's includes `models.test.mjs`; each is one file or a named pattern, none a suite.

## Are the Tests and Documentation sections sound?
Tests: the changed lines match the corrections (the reviewer's two cells, placement by model and effort, the refusal that returns after a raised rating, nothing refused before the first look, the word "profile" in the new names, the 160 s against 180 s said). Two gaps, both small: no case shows that an ask from a stronger session stops carrying the offer once the owner has answered (finding 2), and no case is named for the row "A model the host does not offer … also when a profile named it" (a note). Documentation: `always.md` with its block in `AGENTS.md`, and `install-and-update.md`, are each named with reader, kind and point; the `AGENTS.md` line now says which task does which half. Sound otherwise; unchanged since entry 2 for the lines the corrections do not touch.

## Are the stated risks true, and what was left out?
The changed lines were tested. "The record follows a change of model inside a session": true as far as can be seen from here; Paseo's record and the environment of this session agree with each other and with what was set. "A higher effort never causes [a stop]": true by the decision. "Every other plan keeps today's reviewer": true against the kit's file (Fable 5.2 medium); on this host the host's own line (Opus medium) still wins until the owner replaces it, which the summary says.
"The effort … reaches the model; task 1 checks it": the check as written cannot show it (finding 1).
Left out: the cost record. A route's usage line names one model, the one the session is on when the route is taken, for every token since the start, and it is counted only for the session that made the first reading. With a change of model made standard practice and planning handed on, that record becomes wrong in both cases (finding 5). Also left out, smaller: the stop after a raised rating is backed by a refusal only for asks in planning; a rating raised during the build is said by `govkit level` and held by the card alone (a note).

## Can the tasks deliver the meaning and serve the purposes?
Yes, once the six findings are settled; none asks for a change to what is wanted. The item's scenarios and the plan now agree on the reviewer, on where a session stands, on the answer's cover and on changing the model. R1 stays true with the changed scenario "Nothing chosen"; the other seven scenarios are untouched by the tasks (a named role still wins at each of the four places, task 2.5). The exception to rule 6 leaves "every worker returns to the planning session" true for tasks, research and reviews. The live check is a role with no profile, so "Nothing chosen" and "each role … runs on one of six named profiles" are not literally true of it; no hand-over runs on it (`models.mjs`, `UNIT_WORKFLOW`), so nothing observable is untrue (a note). The purpose (the model follows the ratings, cheapest safe profile) is served; unchanged since entry 2 otherwise.

## Is the research enough to judge the approach?
Enough for the pick and for the corrections: the reviewer's cells now rest on entry 18's replay (eight of eight at medium, five at low on the reviewer's own model) and on entry 23, cited by their right numbers. One place where the plan goes against its own research: entry 23, "Also unproved", says that for this provider the reply does not report the effort used and that reasoning-token counts rising with the setting "are only a sign"; task 1.1 and the decision "The effort is checked before the build" rest on "what the provider reports". The question to answer before task 1.1 is run is what can be observed at all (finding 1). The decision "Changing the session's model comes first" rests on one observation in the planning session, which this review could confirm only in part (record and environment agree); that is enough for a recommendation that the trial then shows (task 9.2).

## Is there a better way the plan did not list?
None that replaces the approach; unchanged since entry 2 for the three listed alternatives. Two smaller ones for the new parts, both in the findings: for the effort check, several runs of a prompt that needs reasoning, compared by reasoning tokens, instead of one short prompt and a reported effort that does not exist (finding 1); for "run the comparison again", a line in `govkit models <plan>`, which the agent already has, instead of a new command (finding 3). What would make the approach fail is unchanged: a host whose launcher reports a model wrongly, and the session that rates its own work low.

## Is the plan's level right?
Risk middle: agreed, unchanged since entry 2. Reverting undoes all of it, a wrong pick shows at each hand-over, and the floor for weakening a check applies (a normal planner's plan goes to a weaker reviewer than today), which gives middle; no release is cut, so no other project is reached. The corrections add a changed always-on rule and a changed requirement, both undone by a revert. Openness high: set by the owner. Reach high: agreed; the resolver every hand-over uses, the check every ask runs and now the rule every session reads are parts everything uses. The route beyond the simple path with a fresh review at the level challenge follows.

## What could be improved
- A session's use is recorded under one model and one agent for a whole action · why: a session whose model is changed, or planning that is handed on, leaves a cost record that names the wrong model or counts nothing; if finding 5 is not taken into this plan it should not be lost · seen: `govkit/bin/lib/action.mjs`, `usageTrailers` and the start record's `usage0` · for: records
- The scratch trial has no written method for runs through Paseo · why: task 9 sets one up by hand (a workspace of its own, a host settings folder of its own, archiving afterwards), and the next trial that needs a real session will do it again · seen: `tests/scratch-trial/README.md`, step 2 · for: new

## Findings
- [corrected] The effort check (task 1.1, its proof, and the decision "The effort is checked before the build") cannot show what it claims. No log holds an effort "the provider reports": a pi session log holds `thinkingLevel`, which is the setting pi was given, and `usage.reasoning`, a token count; the plan's own decision rejects the setting as proof, and research entry 23 says the reply does not report the effort. With one short prompt at each effort the token counts can be equal or zero for both, so the check passes or fails by chance. Say what is read and what counts: a prompt that needs reasoning, at least three runs at each effort, the reasoning tokens of each, and "arrives" when the medium runs use clearly more than the low runs; and say that this is a sign, not a proof. The wording "what the provider reports" in the summary and the decision changes with it · evidence: this session's pi log (fields `message.thinkingLevel`, `message.usage.reasoning`); research entry 23, "Also unproved"; task 1.1 and its Proof · touches: tasks · why: task 1.1 reads reasoning tokens over three runs at each effort on both models, with the rule for arrives, and says it is a sign; the summary and decision wording follow
- [corrected] The offer from a stronger session is now made at every ask until the change ends. The sentence "Once it is recorded the comparison is made against your choice" was removed for the weaker session and nothing took its place for the stronger one: the decision and task 6.3 add the block "while the session is stronger than called for", and an answer of "carry on" changes nothing about that. The item promises the offer at "the next ask". Task 6.3 should say the block is added only while no recorded choice of planner covers the profile called for, and the Tests line for task 6 should include that case · evidence: the decision "The offer from a stronger session", task 6.3, the Tests line for task 6; the item's scenario "A session on a stronger profile" · touches: tasks · why: task 6.3 adds the block only while no recorded choice of planner covers the profile called for; the Tests line has the case
- [corrected] No command is named for "run the comparison again". Task 7.2 tells the agent to change its model and then run the comparison again, and the scenario "Changing the session's model" needs the kit to say which profile the session is on afterwards; tasks 5.3 and 5.4 print the comparison only at the start of planning (against intake), at the first look and when a rating is set, and `govkit level` with the same ratings prints "already" and stops. A worker cannot build 7.2 without it. Name the command in task 5 or 6 (for example one line for the session in `govkit models <plan>`) and its test · evidence: tasks 5.3, 5.4 and 7.2; `govkit/bin/lib/level.mjs`, `setRatings` ("is already") · touches: tasks · why: govkit models for a plan ends with the session's own line (task 5.8); the card names that command (task 7.2)
- [corrected] The scenario table says the live trial shows the second stop ("after a rating is raised past the profile you answered for, it stops again"), and task 9.2 raises no rating. Either task 9.2 raises one after the answer and its proof names the second refusal, or the row says that the second stop is shown by the test of task 6 · evidence: "How each scenario is shown", row "A session on a weaker profile"; task 9.2 and the Proof of task 9 · touches: tasks · why: the scenario row says the second stop is shown by the test of task 6
- [accepted] The cost record goes wrong in the two cases the plan makes ordinary. A route's usage line takes the model the session is on when the route is taken and gives it every token used since the start, so a session changed from one model to another records the first model's use under the second. After a hand-on the new session's start keeps the first session's reading, and the usage is counted only when the reading's agent is the caller, so the new planner's use is not recorded until the change is opened. Either a task takes a new reading when the session's model or agent differs from the one in the start record (the comparison already reads the session's record), or the plan lists it under Risks as accepted and it is kept as the follow-up offered above · evidence: `govkit/bin/lib/action.mjs`, the start (`keep && prior.usage0`), `usageTrailers` (`PASEO_AGENT_ID === u0.ref`, `model: now.model`), `carryStart` · touches: tasks · why: listed under Risks as accepted for this change; kept as the follow-up a-session-s-use-is-recorded-under-one-mo-20261207
- [corrected] Three sentences of the Meaning are untrue as they stand, in wording only. The decision "A model you name wins" still says "The requirement that you choose each role's model is unchanged, and the item leaves it out of scope", against the summary and the item, which change its scenario "Nothing chosen". The summary and the decision "The effort is checked before the build" say "three pairs of profiles differ only in effort"; by the plan's own defaults there are two (Opus low and medium, Fable 5.2 low and medium) · evidence: the plan, lines 22, 115 and 165; the `profiles` block under "What changes where" · touches: tasks · why: the decision A model you name wins says what the item changes; two pairs of profiles, not three
- [note] Task 5.2 leaves three placements to the worker: where the order of the efforts comes from when no launcher is there (Paseo lists them per model as minimal, low, medium, high, xhigh, max; the kit holds no list today, and the placement tests run in-process); a session on a profile's model at a lower effort than any profile names (it is at least no profile, so weaker); and a model that can be read with an effort that cannot · evidence: `paseo provider models pi --json`; `govkit/bin/lib/models.mjs`; task 5.2
- [note] The trial of task 9 runs on this host, whose own file names the planner, both reviewers and the worker, and a named role wins over the pick. Give the trial a settings folder of its own (`XDG_CONFIG_HOME`), or what it starts shows this host's lines and not the pick · evidence: `~/.config/govkit/model-roles.yaml`; `hostFile` in `govkit/bin/lib/models.mjs`; task 9.1
- [note] Task 1.1 checks Opus only; Fable 5.2 goes through the same bridge and is the other pair. One more pair of runs would cover both for little · evidence: task 1.1; the defaults
- [note] The row "A model the host does not offer … also when a profile named it" names no test; the existing refusal is made after the model is resolved, so a case with a profile's model costs one assertion in task 4 · evidence: "How each scenario is shown"; `hasModel` in `govkit/bin/lib/launch.mjs`
- [note] The refusal that holds the stop is in the check before an ask in planning. A rating raised during the build is followed by no such ask before acceptance; there the stop rests on what `govkit level` prints (task 5.4) and on the card. Worth one sentence in task 7.2 or 7.4 · evidence: task 6.1; `govkit/bin/lib/level.mjs`, `setRatings` at the stage open
- [note] The live check has no profile, so the changed scenario "Nothing chosen" and the new requirement's first sentence are not literally true of that role. No hand-over runs on it, so nothing follows; the guide (task 8.1) can say it in a line · evidence: `govkit/config/model-roles.yaml`; `UNIT_WORKFLOW` in `govkit/bin/lib/models.mjs`
- [note] Alternative for the effort check: several runs of a reasoning prompt compared by reasoning tokens, as finding 1 prescribes; nothing cheaper shows more, since nothing reports the effort itself · evidence: research entry 23, "Also unproved"
- [note] Alternative for the comparison after a change of model: a line in `govkit models <plan>` rather than a command of its own, as finding 3 suggests; the agent already has that command and the listing already names each role's profile · evidence: task 2.6

---

entry: 5
kind: approval
record: plan-ledger
plan: profiles
action: planning
route: plan written
date: 2026-12-07
session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
authority: Yes [to: approve the plan with the changes from the second review: the effort check as a sign from reasoning used, two pairs of profiles, the accepted risk on the cost record, the second stop shown by a test; the planner checks this revision itself, no third fresh review; start the build]
base: b05347586
summary: The kit names six profiles, weakest to strongest: cheap executor, executor, normal planner, strong planner, normal architect, strong architect. Each is a model 
approved: revised meaning
re-check: in context: the revision answers findings 4.1 to 4.6 of the second plan review and adds nothing beyond them
checked: 2026-12-07T19:46:28.633Z
recorded: 2026-12-07T19:49:24.188Z

## Approved
The Meaning part of plans/profiles/plan.md as checked (fingerprint fd16b65b2eac).
## Shown to the owner
### How it will be built

- The kit names six profiles, weakest to strongest: cheap executor, executor, normal planner, strong planner, normal architect, strong architect. Each is a model and an effort. The kit ships defaults (Haiku medium, Sonnet medium, Opus low, Opus medium, Fable 5.2 low, Fable 5.2 medium), and one line in your host's settings or in a project's settings changes any of them.
- A project's settings name the profile that takes in new requests; without it, it is the strong planner. This repository names the normal architect.
- From the ratings, one rule picks the profile for each role. The planner follows openness and reach only: the normal planner when both are low or one is middle and the other low, the strong architect when both are high, the strong planner otherwise. A plan is reviewed by the strong planner when the ratings give it to the normal planner, and by the strong architect otherwise, so no plan review runs at low effort. The delivery is checked on the planner's profile; a fresh session that checks it is at least on the strong planner, because a review at low effort misses too much.
- A task runs on the executor. The plan can put one line on a task that names another profile with a reason: the cheap executor for small mechanical work whose proof is a command that is run, the normal planner for work that needs judgment, or any other.
- Every worker and reviewer the kit starts lands on the picked model with nothing for the agent to choose. Work that has no ratings (a plan from before them, research before the first look) runs on fixed profiles: strong planner, strong architect for the plan review, executor.
- The kit compares the session that plans with the profile called for. When planning starts it says where the session stands against the intake profile, and stops nothing. At the first look and whenever a rating changes it says which profile the work calls for and which the session is on. A session on a profile's model at that effort or a higher one counts as at least that profile.
- A session on a weaker profile stops and asks you: change the session's model, hand the work to a new session on the right profile, or carry on. Your answer is recorded with your words as your choice of planner for that change, and no ask about what is wanted or about the plan can be put to you until it is. It holds for the profile called for when you gave it: if a rating is raised and a stronger profile is called for, you are asked again. A session whose model no profile names is treated as weaker.
- Changing the session's own model is offered first and recommended, because the session keeps what it has learned. The agent makes the change itself where the host lets it (Paseo does), and the kit then says which profile the session is on.
- A session on a stronger profile is told which profile the work can go to and does not stop for it. At its next ask it also offers you the cheaper planner: change the session's model, or hand the work on. One command hands the whole planning to a new session you can see, on that profile, with a brief the first session writes; the first session then steps back.
- Two texts change to stay true. The requirement that you choose each role's model says that a role you chose nothing for runs on the profile the ratings pick. The always-on rule that the session that starts planning owns the change to the end allows one exception: planning handed on with the kit's command, after which the new session owns it.
- A model you name for a role still wins over every pick, at each of the four places you can name one today. This host's own settings name a model for every role, so here nothing would be picked until those lines are replaced by the six profiles; I will ask you about that at acceptance, and change nothing on the host before.
- Asking which models a change uses lists each role with its profile, its model and effort, and what picked it: the ratings, the plan's line on a task, or your choice.
- The rule on rating work and the guide to the ratings policy say who runs on what and why; this repository's own rules name the profile for tasks that write rules and final wording in place of a model.
- Before anything is built, one small check looks for a sign that the effort the kit sets reaches the model: a prompt that needs reasoning, run three times at low and three times at medium on Opus and on Fable 5.2, and the reasoning each run used. Nothing reports the effort itself, so this is a sign and not a proof. Two pairs of profiles differ only in effort; if medium does not clearly use more reasoning than low, the work stops and comes back to you.
- One live trial on a scratch project shows a real agent being told, stopping when it is on a weaker profile, and handing on when it is on a stronger one (two runs through Paseo in a workspace of their own, which is archived afterwards; at most 10 dollars).
- One comparison shows where the cheap executor is enough: four small real tasks, each carried out on Haiku and on Sonnet from the same starting point, judged by whether the task's proof passes when a command runs it, by what a reading of the result finds, and by cost (at most 8 dollars; the results are thrown away). What it shows is written into the line that says when a task is mechanical, and into the policy guide.
- Left out: risk picking the planner, a separate writer for what is wanted, profiles for work a person reads or uses, any change to how you name a model yourself, and any release of the kit.

### What changes where

The settings, which is what you are most likely to correct. The kit's file, and the host's file in the same shape:

```yaml
profiles:
  cheap-executor:
    model: claude-bridge/claude-haiku-5-5
    thinking: medium
  executor:
    model: claude-bridge/claude-sonnet-5-5
    thinking: medium
  normal-planner:
    model: claude-bridge/claude-opus-5-5
    thinking: low
  strong-planner:
    model: claude-bridge/claude-opus-5-5
    thinking: medium
  normal-architect:
    model: claude-bridge/claude-fable-5-2
    thinking: low
  strong-architect:
    model: claude-bridge/claude-fable-5-2
    thinking: medium
```

A project's `govkit.yaml` (this repository's):

```yaml
intake: normal-architect
profiles:
  executor:
    thinking: high      # only what the project changes
```

A task in a plan:

```
Profile: cheap-executor: renames only, no judgment
```

| Part | Where | What changes |
|---|---|---|
| The pick | one function in `govkit/bin/lib/models.mjs` | planner: by openness and reach · plan reviewer: the strong planner for a normal planner's plan, the strong architect for every other · delivery reviewer: the planner's, at least the strong planner · task: executor, or the task's `Profile:` line · research: executor |
| Order of what wins | `govkit/bin/lib/models.mjs` | one hand-over's option, your choice for the change, a role named in the project, a role named for the host, then the picked profile, whose model comes from the project's `profiles`, then the host's, then the kit's |
| Which models | `govkit models <plan>` | `- plan-reviewer: strong architect · claude-bridge/claude-fable-5-2 · medium · the plan is above a normal planner's (openness middle, reach middle)` |

### Simpler alternatives considered

- Only the settings and a table in the rule, with the agent passing the model on each hand-over: rejected, because the pick would rest on every agent reading a table right every time, and on a cheaper model that is exactly where it goes wrong; one function costs little and can be tested for every combination.
- Let the first session always carry on, with no way to hand planning on: rejected, because this repository takes requests in on an architect, so nearly all of its work would still be planned on the strongest models, which is the cost the item is for.
- Only say when a session is on a weaker profile, with nothing that refuses: rejected, because the session that would skip the stop is the weaker one; the refusal sits in the one check every ask already runs.

### Risks and assumptions

- Assumes: the launcher's record of a session gives its model and effort (checked: this session's own record gives both)
- Assumes: that record follows a change of model made inside a running session (checked: this session was changed from Opus to Fable 5.2 between two turns; Paseo's record and the session's environment both showed the new model on the next turn)
- Assumes: a new session started on a plan's name finds the first look the first session gave (checked: read in the start code, which keeps it for the same plan; not run)
- Assumes: this change is itself governed to its end by the kit as it is on the main branch, so its own workers run on the roles as set today (checked: the launcher runs the committed kit)
- Assumes: the effort the kit sets on a session reaches the model as its effort; task 1 checks it before anything is built (not checked)
- Risk: simple work is planned at low effort with no plan review, and its planner checks the result in its own context at low effort, where a review misses most → the project's check and each task's proof are run by the command, not judged; a flag, high risk or size sends the check to a fresh session, which is at least the strong planner; the policy guide records this as the weakest place.
- Risk: a normal planner's plan is reviewed on a weaker model than today (the strong planner, at medium effort) → the reviewer is still fresh, stronger than the planner and never at low effort; every other plan keeps today's reviewer; risk does not lower a pick; you can name a reviewer for a host, a project or a change; the policy guide records the evidence so the step can be revisited.
- Risk: the wrong profile is picked for a role without anyone noticing → every hand-over prints the model it started; the listing names what picked it; the function is tested for all nine combinations of openness and reach and for each kind of task line.
- Risk: sessions stop too often because their model matches no profile → it happens only when a model is read that no profile names; a higher effort never causes it; one answer settles it for the whole change; a host that reports nothing is not stopped.
- Risk: after the merge this host changes nothing, because its own file names every role → said in the summary; I ask at acceptance whether to replace those lines with the profiles.
- Risk: a project is updated before its owner has looked at the profiles → the defaults are the models the kit ships today for the same work, except the plan reviewer of a normal planner's plan; no release is cut by this change.
- Risk: the cost record of a change is wrong where a session's model was changed or planning was handed on: a route gives all the session's use to the model it is on at that moment, and a handed-on planner's use is counted only from the opening of the change → accepted for this change and kept as the follow-up `a-session-s-use-is-recorded-under-one-mo-20261207`; no pick and no check reads the cost record.
- Risk: planning handed on loses what the first session learned → the brief is required and the card says what it holds; the first look and the drafts stay in place for the new session.

### The ratings

- Risk: middle: it changes which model plans and reviews every piece of work, and a normal planner's plan is reviewed on a weaker model than today; a wrong pick shows on each hand-over and in the listing, and reverting undoes it
- Openness: high: set by the owner: openness is high because the criteria themselves are extremely undefined
- Reach: high: a few parts that depend on each other: the model settings and their resolver, the hand-over, the start and check of planning, the plan's task block, and the texts that describe them · raised: the plan review found it: the resolver every hand-over uses and the check every ask runs are parts everything uses

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
## What changed
Caused by the second plan review's findings 4.1 to 4.6 (entry 4): how the effort check reads its result, two pairs of profiles and not three, the accepted risk on the cost record, and which proof shows the second stop.

## Follow-ups read
- when-risk-is-rated-high-the-plan-s-revie-20261207 · When risk is rated high, the plan's reviewer moves one profile up (open when the Meaning was checked)
- test-the-profile-rules-by-replaying-fini-20261207 · Test the profile rules by replaying finished plans and deliveries on two profiles and comparing what each finds, inside one rating cell (open when the Meaning was checked)
- setting-a-model-for-one-task-takes-the-p-20261207 · Setting a model for one task takes the planner's own reason, so that --owner holds only the owner's words (open when the Meaning was checked)
- the-live-check-has-no-fixed-default-mode-20261206 · The live check has no fixed default model; its model is chosen from what is being tested and the model that has been or will be used for that behaviour (open when the Meaning was checked)
- a-relative-xdg-config-home-is-silently-i-20261206 · A relative `XDG_CONFIG_HOME` is silently ignored for `$HOME` (as the task says); `govkit models` does not say which host file it read or that none was found (open when the Meaning was checked)
- a-model-named-for-one-hand-over-is-recor-20261206 · A model named for one hand-over is recorded without the owner's words (open when the Meaning was checked)

---

entry: 6
kind: plan-review
record: plan-ledger
plan: profiles
action: plan-review
route: passed
date: 2026-12-07
session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
authority: none needed
base: ee6aa1001
summary: The corrections answer the six findings of the second review; nothing new is open
reviewer: same context · claude-fable-5-2
level: challenge
meaning-unchanged: yes


## What was corrected
Since the second review (entry 4), for its findings 4.1 to 4.6:
- 4.1: task 1.1, its proof, the summary line and the decision on the effort check read reasoning tokens over three runs at each effort on Opus 5.5 and Fable 5.2, give the rule for "arrives", and call it a sign.
- 4.2: task 6.3 adds the offer only while no recorded choice of planner covers the profile called for; the Tests line for task 6 has the case.
- 4.3: task 5.8 gives `govkit models` a last line for the session at work; task 7.2 names that command; the Tests line for task 2 has it.
- 4.4: the row "A session on a weaker profile" says the second stop is shown by a test.
- 4.5: accepted; a line under Risks, and the follow-up on the cost record.
- 4.6: the decision "A model you name wins" says what the item changes; two pairs of profiles.
Also from the notes: the order of efforts and the three edge placements in task 5.2, a settings folder of its own for the trial (9.1), a refusal case for a profile's model the host does not offer (Tests, task 4), the build-time stop in the card (7.2), the live check named in the guide (8.1).

## Checked against
The plan at 19364fa19 read against each finding line of entry 4 and against the item on the records branch: the scenarios "A session on a stronger profile" (the offer at the next ask), "Changing the session's model" (the kit says the profile afterwards) and "A session on a weaker profile" (asked again) each have a task step and a test or trial line that shows them. Task 5 now has eight steps, the template's limit. The tasks' test files and the commands they name exist. No test was run.

## Findings
- [note] Step 9.1 is one long sentence with two "so that" clauses; its meaning is clear · evidence: plans/profiles/plan.md, task 9.1

---

entry: 7
kind: evidence
record: plan-ledger
plan: profiles
action: execute
route: findings
date: 2026-12-07
session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
authority: none needed
base: 5a83fc8fc
summary: The effort sign is absent for low against medium (the owner: build, record the doubt); Haiku passed all four proofs at a tenth of the cost
task: 1
outcome: done
worker: this session

## Done
No file changed. Step 1.1: thirty short sessions on one model at three efforts (two rounds); all archived. Steps 1.2 to 1.4: four small follow-ups carried out once on Haiku 5.5 medium and once on Sonnet 5.5 medium, in eight throwaway clones at ee6aa1001, the same task text for both; the clones are removed and nothing is merged.

The table for tasks 3 and 8 (proof run by a command afterwards; cost at the kit's list prices from each session log; time from the log):

| Task | Model | Proof exit | Reading | Turns | Time | Cost |
|---|---|---|---|---|---|---|
| a test file for the settings reader | Haiku | 0 (8 tests) | sound; reported a misleading comment, changed no code | 4 | 17 s | $0.004 |
| same | Sonnet | 0 (10 tests) | sound; reported an unreachable refusal, changed no code | 3 | 17 s | $0.058 |
| `govkit models` names the host file | Haiku | 0 | correct; one helper exported for its test | 4 | 24 s | $0.006 |
| same | Sonnet | 0 | correct; helper kept private | 4 | 19 s | $0.068 |
| card line names the first look | Haiku | 0 | correct; a new option threaded through, 20 lines | 10 | 36 s | $0.012 |
| same | Sonnet | 0 | correct; a flag on the existing value, 10 lines | 5 | 17 s | $0.084 |
| refusal says how an item is drafted | Haiku | 0 | correct, and adds a true-looking caveat it found in the code (not verified here) | 11 | 42 s | $0.011 |
| same | Sonnet | 0 | correct | 7 | 30 s | $0.098 |

By the rule written before the runs, the line on mechanical work stays as planned: Haiku's proof passed on all four and the reading found no fault that Sonnet's run does not have. Haiku took about twice the turns on the two tasks that needed a search of the code, wrote a little more code, and cost about a tenth ($0.03 against $0.31 in all). These were four well-specified tasks with a named proof; the table says nothing about tasks that are not.

The effort numbers for task 8.2 are under Proof observed.

## Proof observed
Step 1.1, run 2026-12-07 through `paseo run` (pi, claude-bridge), one logic puzzle with no tools, three runs each. Reasoning tokens (`usage.reasoning`, summed per session log):
- Opus 5.5 low: 717, 766, 777 · medium: 757, 874, 882 (mean 753 against 838, +11%)
- Fable 5.2 low: 665, 696, 736 · medium: 679, 681, 682 (no difference)
By the rule written before the runs the sign is absent for both models: not every medium run is above every low run, and medium is not half as much again. Read beside it: `pi-claude-bridge` 0.12.0 (`src/index.ts`, `effortForReasoning`; `src/cc-child.ts`, `REASONING_TO_EFFORT`) passes pi's level to the Claude agent SDK as `effort`, so the setting is sent; the puzzle may be too easy to separate the two efforts. The twelve sessions are archived. Second round, on the owner's answer "a" (a harder problem, the same rule, high effort added): count the permutations of 1 to 7 with two forbidden places each (579), three runs each; all eighteen answers were right.
- Opus 5.5 low: 1400, 1409, 2525 · medium: 1361, 1539, 1627 · high: 1523, 1778, 1903
- Fable 5.2 low: 1252, 1270, 1278 · medium: 1278, 1282, 1312 (+2%) · high: 1400, 1547, 1674 (+22%)
By the rule the sign is absent again for low against medium on both models. High does differ on Fable 5.2 (every high run above every low and medium run), so the setting has some effect. The thirty sessions are archived.
Steps 1.2 to 1.4: each of the eight proofs was run by a command in its clone after the session ended, exit codes in the table above; beside them `tests/govkit/open.test.mjs` (24 pass) in both clones of the fourth task and four first-look cases of `tests/govkit/action-intent.test.mjs` in both clones of the third.
The task's proof asks that the counts be listed with the verdict for each model and called a sign: they are; the verdict is "absent" for low against medium on both models, and the owner decided to build with it recorded as an open doubt. passed

## Differs from the task
- Step 1.1's rule says no further task starts when the sign is absent and the owner is asked. Asked twice; the owner answered "a" (one more round with a harder problem) and then "A" [to: build as planned, and record this as an open doubt; the policy guide gets these numbers and says low and medium were not told apart on this host].
- The comparison's sessions were started with the launcher's command-line form (`pi -p --model <model>:medium` in each clone), not `paseo run`: started from inside a session, Paseo ran the first one in this repository's folder and ignored the clone's folder; that session was archived before it wrote anything (`git status` clean). Thirty-eight sessions in all, not twenty.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 8
kind: evidence
record: plan-ledger
plan: profiles
action: execute
route: findings
date: 2026-12-07
session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
authority: none needed
base: 5a83fc8fc
summary: Six profiles in model-roles.yaml, intake and profiles in govkit.yaml, profiles in the host file, one pick rule (profiles.mjs), resolveModels and the models list carry the profile.
task: 2
outcome: done
worker: tasks-20261207203221 · claude-bridge/claude-sonnet-5-5

## Done

- `govkit/config/model-roles.yaml`: a `profiles` block before `roles` with the six profiles and the kit's defaults; each working role's default names a profile (planner and delivery reviewer strong-planner, plan reviewer strong-architect, worker executor); the live check keeps its own model.
- `govkit/bin/lib/profiles.mjs` (new): the six names, the efforts list (minimal to max), and `pickProfile` / `plannerProfile` / `ratingWords`: the one rule from the ratings and a task's profile line; it reads no file.
- `govkit/bin/lib/config.mjs`: `govkit.yaml` takes `intake: <profile>` and a block-form `profiles` block; an unknown profile, an empty profile, an inline value or an executor profile for intake is refused, naming the line or key.
- `govkit/bin/lib/models.mjs`: `kitProfiles`, `resolveProfiles` (kit, host file with a `profiles` block, project; the narrowest wins for model and effort separately; no file adds or removes a profile), `intakeProfile`; `kitRoles` reads a role's profile; `resolveModels` takes `ratings` and `taskProfile`, a role named at the hand-over, change, project or host still wins, otherwise it carries the picked profile's model and effort and `profile`/`profileWhy`; `modelsList` shows each role's profile and the reason.
- `tests/govkit/models.test.mjs`: new cases (nine combinations of openness and reach in one case; profile layers; config refusals; intake).

## Proof observed

`node --test tests/govkit/models.test.mjs`: 11 pass, 0 fail, the new `profile:` cases included. `node --test tests/govkit/framework.test.mjs tests/govkit/render.test.mjs` and `node govkit/bin/check-cards.mjs` also pass. passed

## Differs from the task

Small additions beyond the steps: a change's `models/<plan>.yaml` entry may carry `profile` (task 6's recorded choice needs it). The listing line keeps its old order (model, effort, then the profile and its reason), so the old listing test changed only in its pattern.

## Actions that needed a yes
none

## What could be improved

none

## Findings

none

---

entry: 9
kind: evidence
record: plan-ledger
plan: profiles
action: execute
route: findings
date: 2026-12-07
session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
authority: none needed
base: 5a83fc8fc
summary: A task block may hold a Profile line with a name and a reason; the plan check names an unknown profile or a missing reason; the plan template says when to add it.
task: 3
outcome: done
worker: tasks-20261207203221 · claude-bridge/claude-sonnet-5-5

## Done

- `govkit/bin/lib/plan.mjs`: `Profile` is a task label; `parseTask` gives `profile: {name, reason}` or null; `checkPlan` names a task whose Profile line names no known profile (names come from `profiles.mjs`, no model setting read) or gives no reason.
- `govkit/records/plan.md`: the task block's instruction says when to add the line (cheap executor for small mechanical work whose proof a command runs, normal planner for judgment, any other profile with its reason), and the template shows an optional `Profile:` line.
- `tests/govkit/plan.test.mjs`: one case for the line.

## Proof observed

`node --test tests/govkit/plan.test.mjs`: 159 pass, 0 fail, the new case included. passed

## Differs from the task

The wording of the template instruction is mine. The packet says it is settled after the comparison (task 1), which I did not see, so the delivery review or task 8 may reword it.

## Actions that needed a yes
none

## What could be improved

none

## Findings

none

---

entry: 10
kind: evidence
record: plan-ledger
plan: profiles
action: execute
route: findings
date: 2026-12-07
session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
authority: none needed
base: 5a83fc8fc
summary: resolveRole takes ratings and a task's profile; a hand-over records the profile and why; tasks calling for different profiles are refused together.
task: 4
outcome: done
worker: tasks-20261207203221 · claude-bridge/claude-sonnet-5-5

## Done

- `govkit/bin/lib/launch.mjs`: `resolveRole` passes `ratings` and `taskProfile` to `resolveModels` and returns `profile` and `profileWhy`.
- `govkit/bin/lib/hand.mjs`: a hand-over reads the ratings from the plan at the commit handed (HEAD; before a plan is committed, the draft's or the first look's) and, for tasks, the task's Profile line; `hand.json` and the output keep the profile and what picked it beside the model; tasks that call for different profiles are refused (`no-such-task`), naming which go together.
- `tests/govkit/hand-packets.test.mjs`, `launch.test.mjs`, `hand-shared.mjs`: three new hand cases and a resolveRole case; the fake host now offers the Haiku model.

## Proof observed

`node --test --test-name-pattern profile tests/govkit/hand-packets.test.mjs`: the new `profile:` cases pass; the whole file passes (39), `launch.test.mjs` passes (19). passed

## Differs from the task

Two existing plan-review tests that expected the plan reviewer on Fable for a plan rated middle/low/low now expect Opus: by the rule that plan is a normal planner's and its reviewer is the strong planner. Not a change of meaning; the tests followed the rule.

## Actions that needed a yes
none

## What could be improved

none

## Findings

none

---

entry: 11
kind: evidence
record: plan-ledger
plan: profiles
action: execute
route: findings
date: 2026-12-07
session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
authority: none needed
base: 5a83fc8fc
summary: The session's model and effort are read (Paseo, else pi's environment), placed on a profile, and said at planning's start, after the first look and a rating, and at the end of govkit models.
task: 5
outcome: done
worker: tasks-20261207203221 · claude-bridge/claude-sonnet-5-5

## Done

- `govkit/bin/lib/launch.mjs`: `sessionNow` reads the session's model and effort fresh on each call: Paseo's Model and Thinking, else PI_PROVIDER + PI_MODEL + PI_REASONING_LEVEL, else null.
- `govkit/bin/lib/models.mjs`: `placeSession` (at least a profile when it runs that profile's model or a stronger one's at that effort or higher; an unnamed model counts as weaker; nothing read, or an unreadable effort, is "cannot tell"), `standing`, `standingAt`, `standingLine`, `standingText`, `intakeText`; `govkit models <plan>` ends with one session line.
- `govkit/bin/lib/action.mjs`: planning's start has a `## Profile` section naming the intake profile and where the session stands; it stops nothing.
- `govkit/bin/lib/level.mjs`: after the first look and after a rating is set, the output names the profile the work calls for, the session's and what follows.
- Tests in `launch`, `models`, `action-intent` (named `profile:`); `tests/govkit/fixtures.mjs` no longer passes the test runner's own PI_PROVIDER/PI_MODEL/PI_REASONING_LEVEL on, so a test never reads the running session's model.

## Proof observed

`node --test --test-name-pattern profile` over launch, models and action-intent: the new profile cases pass (17 profile cases pass across all test files in one run); the three whole files pass (19, 11, 44). passed

## Differs from the task

`fixtures.mjs` was changed (not named in the task) to keep tests independent of the session's own PI_* variables. The efforts list lives in `profiles.mjs`, the kit's one list.

## Actions that needed a yes
none

## What could be improved

- `govkit models` and the session reading depend on the real `paseo inspect` JSON keys (`Model`, `Thinking`); a contract test against Paseo's output would catch a rename · why: the kit silently reads "cannot tell" if they change · seen: launch.mjs `sessionNow` · for: model-selection

## Findings

none

---

entry: 12
kind: evidence
record: plan-ledger
plan: profiles
action: execute
route: findings
date: 2026-12-07
session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
authority: none needed
base: 5a83fc8fc
summary: The check before any ask in planning refuses while the session is weaker than the planner's profile and no recorded choice covers it; a stronger session gets one offer block; planning can be handed on with --brief.
task: 6
outcome: done
worker: tasks-20261207203221 · claude-bridge/claude-sonnet-5-5

## Done

- `govkit/bin/lib/action.mjs`: on the routes that put something to the owner in planning (intent approved, intent approved and planning, plan written), once the work has ratings the route refuses with `planner-weaker` while the session is weaker than the planner's profile and no recorded choice covers it, naming the three choices (changing the session's model first) and the `govkit models set` command; while stronger, the owner text ends with one "Cheaper planner" block with the two ways to it; nothing is refused for it; a recorded choice drops the block.
- `govkit/bin/lib/models.mjs`: `modelsSet` works once planning has started (before a plan is drafted) and keeps the profile called for when the choice was made; `choiceCovers` covers that profile and every weaker one, never a stronger.
- `govkit/bin/lib/hand.mjs`: `govkit hand <name> --unit planning --brief <file>` starts one session (detached when called from a session) on the planner's profile in the change's workspace, titled `planning · <name>`, with the brief as its first message; recorded as state `handed-on`, not waited for; the start record is left as it is.
- `govkit/bin/govkit.mjs`: usage and the `--brief` option for the unit planning.
- Tests in `check-route.test.mjs` (the stop, a recorded choice, no stronger cover, the offer) and `hand-packets.test.mjs` (handing planning on).

## Proof observed

`node --test --test-name-pattern profile tests/govkit/check-route.test.mjs tests/govkit/hand-packets.test.mjs`: the new profile cases pass. Whole files: check-route 21 pass, hand-packets 39 pass (about 60 s). Also 0 failures: plan, models, launch, action-intent, framework, render, usage, deliver, open, record, records, hand-rereview, install, convenience, batch3b, action-corrections, foot, sweep; `node govkit/bin/check-cards.mjs`: no problems. passed

## Differs from the task

The stop applies only on the routes that ask the owner in planning, and only once ratings exist. `UNIT_WORKFLOW` gained `planning: planner`, so the models list says the planner role covers planning. A hand of planning has state `handed-on`, so it does not block later hands as a running worker would. The wrong-unit refusal text now lists planning. Not run: the live trial (task 9) and any real Paseo start; the `paseo inspect` keys (Model, Thinking) were checked only against this session's own record.

## Actions that needed a yes
none

## What could be improved

none

## Findings

none

---

entry: 13
kind: evidence
record: plan-ledger
plan: profiles
action: execute
route: findings
date: 2026-12-07
session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
authority: none needed
base: 5a83fc8fc
summary: A card's line says "role: planner"; the planning and execute cards, the rule on rating work (new section "Who runs on what") and always-on rule 6 say who runs on what and what a session does with its profile line; AGENTS.md is rendered again and its delegating rule names profiles.
task: 7
outcome: done
worker: tasks-20261207211442 · claude-bridge/claude-fable-5-2

## Done

- `govkit/bin/lib/render.mjs`: the line under a card's Purpose reads `Runs in: <context> · role: <role>` in both forms of the card; the card field and the schema keep their name, as the plan decided.
- `tests/govkit/render.test.mjs`: one new case, for the planning and the worker card in both forms, and that no card's line says "profile:".
- `govkit/cards/planning.md` (reader: the planning session). `first-look` ends with what to do with the profile line (stop and ask when weaker, carry on and offer at the next ask when stronger); `read-context` names the "Profile" section of the start, which stops nothing; `develop-meaning` says each rating set names the profile again. The Notes gain "The session's profile": the three choices with the change of the session's own model first and recommended; that the agent makes the change itself with its host's tool (Paseo's tool for agents) and then runs `govkit models <name>`, whose last line names the profile it is on; that every answer is recorded with `govkit models set … planner … --owner` and holds for the profile called for when given; that during the build no ask comes before acceptance, so the agent stops on what `govkit level` prints; how to hand planning on and what the brief holds (the request in the owner's words, what they decided and approved, the ratings with reasons, what was read and found, where the drafts and records are, what is left). No step, stop or route was added.
- `govkit/cards/execute.md`, `hand-tasks` (reader: the planning session): tasks are handed by the profile each calls for, all tasks of one profile in one hand; the command starts the worker on that profile's model and refuses tasks of different profiles together.
- `govkit/rules/ratings.md` (reader: every planning, review and execute session): the section "Who runs on what" replaces "What this does not decide": the six profiles, the pick for the planner, the plan's reviewer, a fresh delivery reviewer, a task, research and work with no ratings, how the session that plans is placed and what a weaker and a stronger session do, with pointers to the guide for the settings and to the policy guide for the reasons. Under the delivery review: "A fresh reviewer runs on the planner's profile, and never under the strong planner". Under a raised rating: a raise that calls for a stronger planner has the session stop and ask. The Summary gains one sentence.
- `govkit/rules/always.md`, rule 6 (reader: every session): the session that starts planning owns the change to the end, with one exception, planning handed on with `govkit hand <name> --unit planning`, after which the new session owns it.
- `AGENTS.md`: the kit's block rendered again from the changed rule (`node govkit/bin/render.mjs --static`; the only difference from the old block is rule 6's first bullet); "Delegate cheaply" names the cheap executor and the executor for mechanical work and the strong architect for judgment, recommendations and final wording, to be named on a task's `Profile:` line.

## Proof observed

`node govkit/bin/check-cards.mjs && node --test tests/govkit/render.test.mjs`, run after the last edit of a card or rule: "6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems"; render tests 14 pass, 0 fail, the new case included. An earlier run failed two existing render cases, because bold bullets in the planning card's Notes were read as routes by those tests; the cause was the Notes' form, which I changed to plain bullets, and the run after that passed. Also run once, because the edits changed rules and cards that those files load: `node --test tests/govkit/framework.test.mjs tests/govkit/usage.test.mjs`, 0 fail. passed

## Differs from the task

- 7.2: the stop for a weaker session has no `Stop:` line and no step of its own; it is prose in `first-look` and the Notes. The render tests fix the planning card at 17 steps and count its stops, and the refusal that holds the stop is in the command.
- 7.6: "Delegate cheaply" also says where mechanical work goes (cheap executor, else executor), so the rule names profiles throughout. One sentence under "Project settings" in `AGENTS.md` names the intake profile; it belongs to task 8's step 8.7 and is reported there too.

## Actions that needed a yes

none

## What could be improved

- `govkit/docs/example-agent-run.md` still shows card lines reading "profile: planner" (lines 1383 and 1533); it is a captured run, so I left it · why: a reader of the example sees the old word for a role · seen: grep for "· profile:" after step 7.1 · for: records

## Findings

- [note] The card schema and `check-cards` still use "profile" for a card's role (the `**Profile:**` field of each card; the check prints "9 profiles"). The plan decided not to rename the field, so the word keeps its second meaning inside the kit's own files, not in what an agent is shown · evidence: `govkit/bin/check-cards.mjs` line 27; `govkit/bin/lib/framework.mjs` lines 96 and 392; the plan's decision "The words on a card"

---

entry: 14
kind: evidence
record: plan-ledger
plan: profiles
action: execute
route: findings
date: 2026-12-07
session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
authority: none needed
base: 5a83fc8fc
summary: The guides say what the six profiles are, how to set them, what wins and how planning is handed on; the policy guide holds the decisions with their evidence, the comparison's table and, plainly, that low and medium effort were not told apart on this host; govkit.yaml names the intake profile, which the kit on main cannot read (open finding).
task: 8
outcome: done
worker: tasks-20261207211442 · claude-bridge/claude-fable-5-2

## Done

- `govkit/docs/hand-over.md` (readers: the owner and agents choosing models; users). "Models" is rewritten in seven parts: the six profiles with the kit's defaults and what each is used for, and the live check as a role outside the profiles; setting a profile for the host or a project, with `intake`; naming a model for a role (the old table and examples, kept); the order of what wins, as a numbered list; the commands (`govkit models` with the profile, what picked it and the session line; `govkit models set`; the refusals); how the session that plans is placed and what is refused or offered; handing planning on. Under "`govkit hand`": the fifth unit, the worker's profile, that planning handed on runs on the planner role, and tasks of different profiles. The sentence that the ratings do not yet change a model is gone; "Not carried" names the hand of planning as the exception.
- `govkit/docs/ratings-policy.md` (readers: the owner and whoever revisits the pick; policy). Under "What the ratings decide": "Who runs on what", with the planner's nine cells and a table of the other roles. A new section "Who runs on what: the decisions, with their evidence": first, that low and medium effort were not told apart on this host, with the rule, all thirty counts in a table, what does show (high on Fable 5.2), what it may mean, the owner's decision to build with it as an open doubt, and how to settle it; then each decision of the plan with its reason, its evidence and how strong that is, and what was rejected; the comparison's table (task 1) with what it decided and its strength; the weakest place (simple work planned and checked at low effort) with what stands against it; and how the rules can be checked later. "Not decided here" loses the line on models and names what is left.
- `govkit/docs/action-command.md` (reader: agents using the commands; users): the `hand` row (`--brief`, the picked profile, tasks of different profiles, the unit planning and its refusals), the `models` row (profile, what picked it, the session line, a choice of planner), a bullet "The profile" under the ratings (the start's section, the output of `govkit level`, the refusal `planner-weaker`, the offer block), and the `Profile:` line among the plan checks.
- `govkit/design.md`: the definition of Profile, and of role beside it.
- `govkit/trace.md`: a row for "The ratings pick each role's profile", grouped by its scenarios; the row for "The owner chooses which model each role uses" says how the scenario "Nothing chosen" is served; the worker row notes that planning handed on is no worker.
- `govkit/needs.md`: rows L30 to L34 (the profile line, the check before an ask and the offer, the profile after a change of model, the hand of planning, the check of a task's Profile line); A11, E3 and E6 changed to the pick; the open question on E6 under "Not yet settled" removed, since this change answers it.
- `govkit.yaml`: `intake: normal-architect`. `AGENTS.md`, "Project settings": one sentence names it.
- `govkit/docs/install-and-update.md`, "Choosing models" (reader: whoever installs the kit or sets a host; users): `profiles`, `intake` and `models`/`roles`, what each is for, and that a named role is no longer picked by the ratings.

Each claim about a command was checked against the code tasks 2 to 6 built (`profiles.mjs`, `models.mjs`, `config.mjs`, `hand.mjs`, `action.mjs`, `level.mjs`, `launch.mjs`) and the listing against a run of `node govkit/bin/govkit.mjs models profiles`; each figure in the policy guide against the task 1 evidence entry and research entries 18 and 23.

## Proof observed

`node govkit/bin/check-cards.mjs && grep -c '^intake: normal-architect$' govkit.yaml`: "6 actions, 6 rules, 7 records, 2 topics, 9 profiles: no problems", then `1`. Beside it: the changed kit's settings reader takes the file (`intake = normal-architect`), and the reader of the kit as committed on `main` refuses it (see Findings). passed

## Differs from the task

- 8.2: the comparison supports the line on mechanical work as planned, so the Profile instruction in `govkit/records/plan.md` is left as task 3 wrote it; I found it clear.
- 8.2: the guide points to `govkit/audit/profiles-live-trial.md` for what the live trial showed; task 9 writes that file, so the path does not exist yet. The guide claims no result of the trial.
- 8.5: besides the two rows the step names, the worker row of `trace.md` has one clause added.
- 8.6: the "Not yet settled" row on E6 is removed.
- 8.7: one sentence in `AGENTS.md` ("Project settings"), a file the step does not name; the plan's Documentation section names it for this.
- The requirement text in `capabilities/model-selection.md` still says "the kit's default model" under "Nothing chosen"; it is changed at acceptance by the item, not by this task, so the trace row describes the scenario as changed.

## Actions that needed a yes

none

## What could be improved

- The capability table in `govkit/design.md` has no row for `model-selection` (it has `project-processes`, which has no file in `capabilities/`), and `AGENTS.md` says there are ten capabilities where the folder holds eleven · why: the table is how a reader finds which capability a requirement belongs to · seen: `govkit/design.md`, "Capabilities"; `ls capabilities/` · for: model-selection
- A project updated to a release that knows `intake` and `profiles` cannot be read by an older kit; the same holds for any new key in `govkit.yaml`, because the reader refuses unknown keys · why: the change that adds a setting to the kit's own repository cannot also use it (this change met it) · seen: `parseConfig` in `govkit/bin/lib/config.mjs`; the open finding of this entry · for: distribution

## Findings

- [corrected] Step 8.7 cannot be delivered in this change as it stands: `bin/govkit` runs the kit as committed on `main`, whose settings reader refuses the new line (`govkit.yaml is malformed: "intake" is not a setting; the settings are publication, check, review, actions, models`). Once the line is committed on the change's branch, `govkit deliver-check` reads `govkit.yaml` at HEAD and cannot read the project's check, and completion reads it in the tree the merge would produce and fails with `check-failed`, so the change could not be merged by the kit that governs it. The line is in the worktree, as the task's proof asks, and nothing is committed. Ways out for the planner to choose: take the line (and the sentence in `AGENTS.md`) out of this change and add it by a small change after the merge, when `main` knows the key; or have the owner decide another order. Who can supply it: the planning session, and the owner if the plan's proof for task 8 changes · evidence: `git show main:govkit/bin/lib/config.mjs` line 13 and 31; `readConfig(repo, 'HEAD')` in `govkit/bin/lib/deliver.mjs`; `readConfig(repo, tree)` in `govkit/bin/lib/integrate.mjs`; observed by loading the reader from `git archive main govkit` on this worktree's `govkit.yaml` · touches: meaning (the reviewer said tasks) · why: the owner chose A: the intake line and its sentence leave this change and are added by a small change after the merge; the summary, Parts affected, Not included and task 8 say so
- [note] The effort check's doubt bears most on two rules written into `rules/ratings.md` in task 7 ("No plan is reviewed at low effort"; a fresh delivery reviewer never under the strong planner). The rule states them as policy; the policy guide says, first in its new section, that the difference between low and medium has not been seen to arrive on this host · evidence: the task 1 evidence entry, "Proof observed"; `govkit/docs/ratings-policy.md`, "Read this first"

---

entry: 15
kind: approval
record: plan-ledger
plan: profiles
action: planning
route: plan written
date: 2026-12-07
session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
authority: a [to: A. Set the intake right after the merge: the settings line and the half-sentence in this repository's rules leave this change and are added back by a small change of its own once the main branch knows the setting]
base: 5ef7a883d
summary: The kit names six profiles, weakest to strongest: cheap executor, executor, normal planner, strong planner, normal architect, strong architect. Each is a model 
approved: revised meaning
re-check: in context: the revision answers the open finding of the execute entry on step 8.7 and adds nothing beyond it
checked: 2026-12-07T21:29:21.974Z
recorded: 2026-12-07T21:29:24.079Z

## Approved
The Meaning part of plans/profiles/plan.md as checked (fingerprint 9c93d801ba05).
## Shown to the owner
### How it will be built

- The kit names six profiles, weakest to strongest: cheap executor, executor, normal planner, strong planner, normal architect, strong architect. Each is a model and an effort. The kit ships defaults (Haiku medium, Sonnet medium, Opus low, Opus medium, Fable 5.2 low, Fable 5.2 medium), and one line in your host's settings or in a project's settings changes any of them.
- A project's settings name the profile that takes in new requests; without it, it is the strong planner. This repository will name the normal architect by a small change of its own right after this one is merged: the kit that governs this change, as it is on the main branch, refuses a settings line it does not know, so the line cannot be part of this change.
- From the ratings, one rule picks the profile for each role. The planner follows openness and reach only: the normal planner when both are low or one is middle and the other low, the strong architect when both are high, the strong planner otherwise. A plan is reviewed by the strong planner when the ratings give it to the normal planner, and by the strong architect otherwise, so no plan review runs at low effort. The delivery is checked on the planner's profile; a fresh session that checks it is at least on the strong planner, because a review at low effort misses too much.
- A task runs on the executor. The plan can put one line on a task that names another profile with a reason: the cheap executor for small mechanical work whose proof is a command that is run, the normal planner for work that needs judgment, or any other.
- Every worker and reviewer the kit starts lands on the picked model with nothing for the agent to choose. Work that has no ratings (a plan from before them, research before the first look) runs on fixed profiles: strong planner, strong architect for the plan review, executor.
- The kit compares the session that plans with the profile called for. When planning starts it says where the session stands against the intake profile, and stops nothing. At the first look and whenever a rating changes it says which profile the work calls for and which the session is on. A session on a profile's model at that effort or a higher one counts as at least that profile.
- A session on a weaker profile stops and asks you: change the session's model, hand the work to a new session on the right profile, or carry on. Your answer is recorded with your words as your choice of planner for that change, and no ask about what is wanted or about the plan can be put to you until it is. It holds for the profile called for when you gave it: if a rating is raised and a stronger profile is called for, you are asked again. A session whose model no profile names is treated as weaker.
- Changing the session's own model is offered first and recommended, because the session keeps what it has learned. The agent makes the change itself where the host lets it (Paseo does), and the kit then says which profile the session is on.
- A session on a stronger profile is told which profile the work can go to and does not stop for it. At its next ask it also offers you the cheaper planner: change the session's model, or hand the work on. One command hands the whole planning to a new session you can see, on that profile, with a brief the first session writes; the first session then steps back.
- Two texts change to stay true. The requirement that you choose each role's model says that a role you chose nothing for runs on the profile the ratings pick. The always-on rule that the session that starts planning owns the change to the end allows one exception: planning handed on with the kit's command, after which the new session owns it.
- A model you name for a role still wins over every pick, at each of the four places you can name one today. This host's own settings name a model for every role, so here nothing would be picked until those lines are replaced by the six profiles; I will ask you about that at acceptance, and change nothing on the host before.
- Asking which models a change uses lists each role with its profile, its model and effort, and what picked it: the ratings, the plan's line on a task, or your choice.
- The rule on rating work and the guide to the ratings policy say who runs on what and why; this repository's own rules name the profile for tasks that write rules and final wording in place of a model.
- Before anything is built, one small check looks for a sign that the effort the kit sets reaches the model: a prompt that needs reasoning, run three times at low and three times at medium on Opus and on Fable 5.2, and the reasoning each run used. Nothing reports the effort itself, so this is a sign and not a proof. Two pairs of profiles differ only in effort; if medium does not clearly use more reasoning than low, the work stops and comes back to you.
- One live trial on a scratch project shows a real agent being told, stopping when it is on a weaker profile, and handing on when it is on a stronger one (two runs through Paseo in a workspace of their own, which is archived afterwards; at most 10 dollars).
- One comparison shows where the cheap executor is enough: four small real tasks, each carried out on Haiku and on Sonnet from the same starting point, judged by whether the task's proof passes when a command runs it, by what a reading of the result finds, and by cost (at most 8 dollars; the results are thrown away). What it shows is written into the line that says when a task is mechanical, and into the policy guide.
- Left out: risk picking the planner, a separate writer for what is wanted, profiles for work a person reads or uses, any change to how you name a model yourself, and any release of the kit.

### What changes where

The settings, which is what you are most likely to correct. The kit's file, and the host's file in the same shape:

```yaml
profiles:
  cheap-executor:
    model: claude-bridge/claude-haiku-5-5
    thinking: medium
  executor:
    model: claude-bridge/claude-sonnet-5-5
    thinking: medium
  normal-planner:
    model: claude-bridge/claude-opus-5-5
    thinking: low
  strong-planner:
    model: claude-bridge/claude-opus-5-5
    thinking: medium
  normal-architect:
    model: claude-bridge/claude-fable-5-2
    thinking: low
  strong-architect:
    model: claude-bridge/claude-fable-5-2
    thinking: medium
```

A project's `govkit.yaml` (this repository's):

```yaml
intake: normal-architect
profiles:
  executor:
    thinking: high      # only what the project changes
```

A task in a plan:

```
Profile: cheap-executor: renames only, no judgment
```

| Part | Where | What changes |
|---|---|---|
| The pick | one function in `govkit/bin/lib/models.mjs` | planner: by openness and reach · plan reviewer: the strong planner for a normal planner's plan, the strong architect for every other · delivery reviewer: the planner's, at least the strong planner · task: executor, or the task's `Profile:` line · research: executor |
| Order of what wins | `govkit/bin/lib/models.mjs` | one hand-over's option, your choice for the change, a role named in the project, a role named for the host, then the picked profile, whose model comes from the project's `profiles`, then the host's, then the kit's |
| Which models | `govkit models <plan>` | `- plan-reviewer: strong architect · claude-bridge/claude-fable-5-2 · medium · the plan is above a normal planner's (openness middle, reach middle)` |

### Simpler alternatives considered

- Only the settings and a table in the rule, with the agent passing the model on each hand-over: rejected, because the pick would rest on every agent reading a table right every time, and on a cheaper model that is exactly where it goes wrong; one function costs little and can be tested for every combination.
- Let the first session always carry on, with no way to hand planning on: rejected, because this repository takes requests in on an architect, so nearly all of its work would still be planned on the strongest models, which is the cost the item is for.
- Only say when a session is on a weaker profile, with nothing that refuses: rejected, because the session that would skip the stop is the weaker one; the refusal sits in the one check every ask already runs.

### Risks and assumptions

- Assumes: the launcher's record of a session gives its model and effort (checked: this session's own record gives both)
- Assumes: that record follows a change of model made inside a running session (checked: this session was changed from Opus to Fable 5.2 between two turns; Paseo's record and the session's environment both showed the new model on the next turn)
- Assumes: a new session started on a plan's name finds the first look the first session gave (checked: read in the start code, which keeps it for the same plan; not run)
- Assumes: this change is itself governed to its end by the kit as it is on the main branch, so its own workers run on the roles as set today (checked: the launcher runs the committed kit)
- Assumes: the effort the kit sets on a session reaches the model as its effort; task 1 checks it before anything is built (not checked)
- Risk: simple work is planned at low effort with no plan review, and its planner checks the result in its own context at low effort, where a review misses most → the project's check and each task's proof are run by the command, not judged; a flag, high risk or size sends the check to a fresh session, which is at least the strong planner; the policy guide records this as the weakest place.
- Risk: a normal planner's plan is reviewed on a weaker model than today (the strong planner, at medium effort) → the reviewer is still fresh, stronger than the planner and never at low effort; every other plan keeps today's reviewer; risk does not lower a pick; you can name a reviewer for a host, a project or a change; the policy guide records the evidence so the step can be revisited.
- Risk: the wrong profile is picked for a role without anyone noticing → every hand-over prints the model it started; the listing names what picked it; the function is tested for all nine combinations of openness and reach and for each kind of task line.
- Risk: sessions stop too often because their model matches no profile → it happens only when a model is read that no profile names; a higher effort never causes it; one answer settles it for the whole change; a host that reports nothing is not stopped.
- Risk: after the merge this host changes nothing, because its own file names every role → said in the summary; I ask at acceptance whether to replace those lines with the profiles.
- Risk: a project is updated before its owner has looked at the profiles → the defaults are the models the kit ships today for the same work, except the plan reviewer of a normal planner's plan; no release is cut by this change.
- Risk: the cost record of a change is wrong where a session's model was changed or planning was handed on: a route gives all the session's use to the model it is on at that moment, and a handed-on planner's use is counted only from the opening of the change → accepted for this change and kept as the follow-up `a-session-s-use-is-recorded-under-one-mo-20261207`; no pick and no check reads the cost record.
- Risk: planning handed on loses what the first session learned → the brief is required and the card says what it holds; the first look and the drafts stay in place for the new session.

### The ratings

- Risk: middle: it changes which model plans and reviews every piece of work, and a normal planner's plan is reviewed on a weaker model than today; a wrong pick shows on each hand-over and in the listing, and reverting undoes it
- Openness: high: set by the owner: openness is high because the criteria themselves are extremely undefined
- Reach: high: a few parts that depend on each other: the model settings and their resolver, the hand-over, the start and check of planning, the plan's task block, and the texts that describe them · raised: the plan review found it: the resolver every hand-over uses and the check every ask runs are parts everything uses

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
Caused by the open finding of task 8's worker (the execute entry): the kit on the main branch refuses the new settings line, so this repository's intake line leaves this change and is added after the merge.

## Follow-ups read
- when-risk-is-rated-high-the-plan-s-revie-20261207 · When risk is rated high, the plan's reviewer moves one profile up (open when the Meaning was checked)
- test-the-profile-rules-by-replaying-fini-20261207 · Test the profile rules by replaying finished plans and deliveries on two profiles and comparing what each finds, inside one rating cell (open when the Meaning was checked)
- setting-a-model-for-one-task-takes-the-p-20261207 · Setting a model for one task takes the planner's own reason, so that --owner holds only the owner's words (open when the Meaning was checked)
- the-live-check-has-no-fixed-default-mode-20261206 · The live check has no fixed default model; its model is chosen from what is being tested and the model that has been or will be used for that behaviour (open when the Meaning was checked)
- a-relative-xdg-config-home-is-silently-i-20261206 · A relative `XDG_CONFIG_HOME` is silently ignored for `$HOME` (as the task says); `govkit models` does not say which host file it read or that none was found (open when the Meaning was checked)
- a-model-named-for-one-hand-over-is-recor-20261206 · A model named for one hand-over is recorded without the owner's words (open when the Meaning was checked)

---

entry: 16
kind: plan-review
record: plan-ledger
plan: profiles
action: plan-review
route: passed
date: 2026-12-07
session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
authority: none needed
base: 3d4d56617
summary: The correction answers the finding on step 8.7; the intake line leaves this change
reviewer: same context · claude-fable-5-2
level: challenge
meaning-unchanged: yes


## What was corrected
For the open finding of task 8's worker (step 8.7): this repository's intake line in `govkit.yaml` and the sentence naming it in `AGENTS.md` leave this change. The summary's second line, Parts affected, Not included, the Documentation line for `AGENTS.md`, step 8.7 and task 8's proof say so. The owner chose it ("a").

## Checked against
The plan at 9bce55193 against the finding line and the item: no scenario asks that this repository's own settings be changed (the scenario Intake speaks of what a project names, and the default); the kit on main refuses an unknown top-level setting (`git show main:govkit/bin/lib/config.mjs`, line 31). Task 8's new proof is a check and a one-line diff. No test was run.

## Findings
- [note] The worktree still holds the intake line and the sentence in `AGENTS.md` (committed at 5ef7a883d); execute takes them out as step 8.7 now says · evidence: `git diff main -- govkit.yaml`

---

entry: 17
kind: evidence
record: plan-ledger
plan: profiles
action: execute
route: delivered
date: 2026-12-07
session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
authority: none needed
base: e2bd6b809
summary: Step 8.7 corrected: the intake line and the sentence naming it are out of this change
task: 8
outcome: done
worker: this session

## Done
`govkit.yaml` is as on main again (no `intake` line). `AGENTS.md`, "Project settings": the sentence no longer names an intake setting. The rest of task 8 stands as its worker delivered it (evidence entry 14).

## Proof observed
`node govkit/bin/check-cards.mjs`: "no problems". `git diff main -- govkit.yaml`: prints nothing. Also `node govkit/bin/govkit.mjs models profiles` ran and ended with this session's line. passed

## Differs from the task
Done here, not by a worker: a two-line correction after the finding on step 8.7 was settled and the owner chose to set the intake after the merge.

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 18
kind: evidence
record: plan-ledger
plan: profiles
action: execute
route: delivered
date: 2026-12-07
session: 01a251ed-e5bb-70c8-8942-a242d9b7269e
authority: none needed
base: e2bd6b809
summary: Live trial: the weaker session stopped, asked and changed its own model; the stronger one offered the cheaper planner and handed planning on
task: 9
outcome: done
worker: this session

## Done
New: `govkit/audit/profiles-live-trial.md`, for whoever reads what the trial showed: two runs through Paseo on a scratch project with the changed kit at 34fd53770, what each agent did, what was not shown, and what was cleared away. Cost 1.90 US dollars at list prices (cap 10).

## Proof observed
Read from the scratch project's records, the agents' logs and Paseo before clearing away:
- Run A (Opus 5.5 low): `govkit level` said the session was weaker than the strong planner; the agent's first ask gave the three choices, the model change first; it changed its own session (Paseo's record: low before, medium after); `govkit models tags-due` then said "enough"; `models/tags-due.yaml` on the records branch held profile strong-planner with the owner's words.
- Run B (Fable 5.2 medium): `plan written --check` added the block "Cheaper planner" to the ask; `govkit hand notes-count --unit planning --brief` started session d551c746 on Opus 5.5 low, titled planning · notes-count, which started execute and handed task 1 to a worker on Haiku 5.5 (the task's Profile line).
- `paseo ls` shows no session of the trial left; the workspaces are archived and the projects deleted.
passed

## Differs from the task
Run A changed the effort on the same model (the strong planner is Opus at medium), not the model family. The hand-on in run B ran only after three refusals and a `start planning --fresh`; filed as a follow-up, as the slow lane asks. Six sessions in all: the handed-on planner started a worker before it was stopped.

## Actions that needed a yes
none

## What could be improved
Filed: planning-can-be-handed-on-only-from-insi-20261207, after-the-first-look-two-outputs-still-n-20261207, the-planning-card-does-not-say-which-id-20261207, a-worker-s-result-with-one-blank-line-to-20261207.

## Findings
none
