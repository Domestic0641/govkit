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
