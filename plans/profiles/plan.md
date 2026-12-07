# Plan: profiles

Items: profiles-follow-the-ratings
Risk: middle: it changes which model plans and reviews every piece of work, and a normal planner's plan is reviewed on a weaker model than today; a wrong pick shows on each hand-over and in the listing, and reverting undoes it
Openness: high: set by the owner: openness is high because the criteria themselves are extremely undefined
Reach: high: a few parts that depend on each other: the model settings and their resolver, the hand-over, the start and check of planning, the plan's task block, and the texts that describe them · raised: the plan review found it: the resolver every hand-over uses and the check every ask runs are parts everything uses

## Executive summary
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

## Parts affected
- `govkit/config/model-roles.yaml`: the six profiles with the kit's defaults, in order; each role's default names a profile in place of a model · used by: `govkit/bin/lib/models.mjs`, and every project through an update
- `govkit/bin/lib/models.mjs`: reads the profiles from the kit, the host and the project; the one rule that picks a role's profile from the ratings and a task's line; places a session on the ladder of profiles; `govkit models` names profile and what picked it; a choice can be recorded once planning has started · used by: `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/govkit.mjs`
- `govkit/bin/lib/config.mjs`: the project settings take `profiles` and `intake` · used by: `govkit/bin/lib/models.mjs` and every command that reads the settings
- `govkit/bin/lib/launch.mjs`: passes the ratings and the task's profile on when a role is resolved; reads the model and effort of the session at work · used by: `govkit/bin/lib/hand.mjs`
- `govkit/bin/lib/hand.mjs`: a hand-over gives the ratings and the task's line to the pick; tasks that call for different profiles are not handed together; planning can be handed on, one way · used by: the cards `planning`, `plan-review`, `execute`, `delivery-review`
- `govkit/bin/lib/plan.mjs`: a task may hold a `Profile:` line, which the plan check reads: a known profile and a reason · used by: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/record-cmd.mjs`
- `govkit/bin/lib/level.mjs`: after the first look and after a rating is set, says which profile the work calls for and which the session is on · used by: `govkit/bin/govkit.mjs`
- `govkit/bin/lib/inputs.mjs`: the start of planning names the intake profile and compares the session with it · used by: `govkit/bin/lib/action.mjs`
- `govkit/bin/lib/action.mjs`: the check before an ask refuses while the planning session is on a weaker profile than called for and no choice of the owner's is recorded · used by: every route
- `govkit/bin/lib/render.mjs`: a card's line that names its role says "role", so that "profile" has one meaning · used by: `govkit start`
- `govkit/bin/govkit.mjs`: the usage and help of the changed commands · used by: `bin/govkit`
- `govkit/records/plan.md`: the task block's instruction for the `Profile:` line · used by: the plan draft and the plan check
- `govkit/cards/planning.md`: what to do with the profile line at the first look: stop and ask when weaker, hand on or carry on when stronger · used by: the planning session
- `govkit/cards/execute.md`: tasks are handed by the profile each calls for · used by: the planning session
- `govkit/rules/ratings.md`: a section on which profile each role runs on, in place of "What this does not decide" · used by: planning, both reviews and execute
- `govkit/docs/`: `ratings-policy.md` (the decisions and their reasons), `hand-over.md` (the profiles, their settings, handing planning on), `action-command.md` · used by: the owner and agents using the commands
- `govkit/design.md`, `govkit/trace.md`, `govkit/needs.md`: the word profile, and the new requirement mapped to its parts · used by: whoever checks or learns the kit
- `AGENTS.md`, `govkit.yaml`: this repository's own part names profiles, and its settings name the intake profile · used by: every session in this repository
- `tests/govkit/`: the tests of the files above · used by: the project's check
- Evidence read: research entry 18 (thirteen pieces of our own work rated after the fact, and which model planned and reviewed them), the finished plan `levels` with its ledger (what it left for this change), the host's model file, and this session's Paseo record.

## What changes where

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

## Simpler alternatives considered
- Only the settings and a table in the rule, with the agent passing the model on each hand-over: rejected, because the pick would rest on every agent reading a table right every time, and on a cheaper model that is exactly where it goes wrong; one function costs little and can be tested for every combination.
- Let the first session always carry on, with no way to hand planning on: rejected, because this repository takes requests in on an architect, so nearly all of its work would still be planned on the strongest models, which is the cost the item is for.
- Only say when a session is on a weaker profile, with nothing that refuses: rejected, because the session that would skip the stop is the weaker one; the refusal sits in the one check every ask already runs.

## Decisions
### Where the profiles live
- **Choice:** A `profiles` block in the three settings files that exist (the kit's, the host's, the project's), the narrowest winning for the model and for the effort separately. The six names and their order are the kit's; a file may change a profile's model or effort, not add or remove one.
- **Why:** It is the shape and the precedence the role settings already have, so nothing new is learned and the same reader serves.
- **Rejected:** A new settings file for profiles; profiles a project can add (the pick would have no place for them).

### One rule picks, in the place that already decides the model
- **Choice:** One function takes the ratings and, for a task, its `Profile:` line, and gives each role's profile with the reason. The function that resolves a role's model today calls it when no choice of the owner's names that role. Work with no ratings uses the profile each role's default names in the kit's file.
- **Why:** Every hand-over already goes through that one resolver, so no caller chooses anything and no second path exists.
- **Rejected:** The pick inside the function that says what follows from the ratings (`plan.mjs`): it would pull model settings into the plan's parser. Picks written as a table in the settings: a rule the owner fixed would become a setting someone can break.

### A model you name wins
- **Choice:** A role named at the host, the project, the change or one hand-over wins over the pick, exactly as it wins over the kit's default today. The listing says so for each role.
- **Why:** The requirement that you choose each role's model is unchanged, and the item leaves it out of scope.
- **Rejected:** Dropping role choices at the host and the project in favour of profiles only: it would silently undo settings you made.

### A task names its profile in one line
- **Choice:** An optional line on a task, `Profile: <name>: <reason>`. Mechanical work is marked by naming the cheap executor, work that needs judgment by naming the normal planner; any other profile is named the same way. The check reads only that the name is one of the six and that a reason is there. Tasks that call for different profiles are handed separately; the command says which.
- **Why:** One line and one check serve all three cases of the requirement, and nothing reads the prose.
- **Rejected:** Two marks (`mechanical`, `judgment`) and a third line for other profiles: three forms for one fact.

### The planner's profile is the one the ratings call for
- **Choice:** The reviewer's and the delivery check's profile are counted from the profile the ratings call for, read from the plan, not from the model the planning session happened to be on. When you named a model for the planner, the reviews still follow the ratings.
- **Why:** It can be read from the repository at any time, is the same on every host, and a planner on a weaker model by your choice still gets the review its work calls for.
- **Rejected:** Recording the planning session's own model and counting from it: a second record to keep, and a stronger session would raise the cost of every review after it.

### What the outside evidence changed
- **Choice:** Two things. A fresh session that checks a delivery is never on a weaker profile than the strong planner. The strong planner is Opus at medium effort. Nothing else in the defaults or the pick is changed: the evidence supports the rest or leaves it undecided.
- **Why:** In the one preregistered study of review effort, Opus at low effort accepted two in three wrong patches, and nearly all of the gain came from low to medium; our own replay of a plan review showed the same step. Low effort lost little on well-specified work and much on open work, which is what the pick already keeps off the normal planner.
- **Rejected:** Risk moving the reviewer up a step, and a higher effort for long tasks: the evidence for each is weak, and a plan can already name a profile for a task. Measuring the rules on our own record first: at our volume routine records show only large differences; a paired replay is the cheap design and is left as a follow-up.

### Haiku against Sonnet on our own tasks
- **Choice:** Four small tasks taken from the open follow-ups that are small fixes with a test, each handed with the same task text to the cheap executor and to the executor, in throwaway copies of the repository at the same commit. For each run: did the proof pass when run by a command, what does the planner's reading of the change find, how long and how much. Nothing from the runs is merged. The outcome is a short table in the policy guide and the wording of when a task names the cheap executor.
- **Why:** You asked for it, and the outside evidence on the smallest model is the vendor's own or from blogs; eight runs on our own kind of task is the cheapest evidence that bears on the one line a planner has to judge.
- **Rejected:** Running this change's own tasks twice: its tasks build on each other, so a second run has no clean starting point. A larger sample: at about 700 tasks an arm for a small difference, only a large difference can be seen either way, and four pairs show that.

### Which profile a session is on
- **Choice:** The kit reads the model and effort of the session at work from the launcher's record of it, or from the session's own environment where there is no launcher. It is on the strongest profile that names exactly that model and effort. When nothing can be read, the kit says that it cannot tell and names the profile called for; the work goes on. A model that can be read and matches no profile counts as weaker.
- **Why:** An exact match needs no ranking of models or efforts; an unknown model planning unasked is the case the stop exists for, while a host that reports nothing should not stop on every piece of work.
- **Rejected:** Ranking efforts and model families so that any session can be placed: a table to maintain for a rare case. Having the agent declare its own profile: it is the weaker session that would get it wrong.

### The stop for a weaker session
- **Choice:** The comparison is printed when planning starts (against the intake profile), at the first look and when a rating is set. While the session is weaker than called for, the check before any ask refuses and names the three choices. Each of your three answers is recorded the same way, as your choice of planner model for this change with your words: the session's own model to carry on, the called-for model when the session is changed or the work is handed on. Once it is recorded the comparison is made against your choice.
- **Why:** The record and its command exist; one refusal in a check that every ask already runs holds the stop.
- **Rejected:** A new record for the answer; refusing every command while the session is weaker, which would also stop the reading and research that harm nothing.

### The offer from a stronger session
- **Choice:** While the planning session is on a stronger profile than called for, the check before an ask adds one block to the text you are shown: the profile the work can go to, and the two ways to get there. It refuses nothing. Your answer is recorded like any choice of planner for the change.
- **Why:** You asked that it be offered at the next stop that is due anyway, with whatever else is asked; the check already composes that text.
- **Rejected:** A stop of its own: one more interruption to save money on work that is already safe.

### Handing the planning on
- **Choice:** `govkit hand <name> --unit planning --brief <file>` starts one visible session on the planner's profile, in the place the change's sessions go, named for planning, with the brief as its first message. It is not waited for and returns nothing; the first session writes nothing more for that work. The first look stays in the start record for the new session.
- **Why:** A stronger session told that the work can go to a cheaper planner needs a way to send it, and you asked that every session be started through the kit and be visible.
- **Rejected:** A packet and a result as for a worker: a planner owns the work to its end and reports to you, not to the session that started it.

### The words on a card
- **Choice:** The line a card prints as "profile: planner" says "role: planner".
- **Why:** After this change "profile" means one of the six; the card names a role.
- **Rejected:** Renaming the field inside the cards and the card schema: more files for the same effect.

### Proof by trial
- **Choice:** One live trial of two runs on a scratch project with the changed kit: a session on a weaker profile than its request calls for, and a session on a stronger one. Judged from what the agent did. At most 10 dollars.
- **Why:** Whether an agent stops, asks the three choices and hands on is behaviour that no test of a command can show.
- **Rejected:** A run for each role's pick: those are fixed by the function and shown by its tests.

## Risks and assumptions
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

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| profiles-follow-the-ratings | The ratings pick each role's profile | The profiles | The kit lists six profiles in order, each with a model and an effort, and a line in your host's or a project's settings changes one | proof |
| profiles-follow-the-ratings | The ratings pick each role's profile | Intake | A session that takes in a request is told which profile this project names for intake, before it rates the work | proof |
| profiles-follow-the-ratings | The ratings pick each role's profile | The planner | The planner picked is the normal planner, the strong planner or the strong architect, by the ratings for openness and reach only, for all nine combinations | proof |
| profiles-follow-the-ratings | The ratings pick each role's profile | One planner | When the ratings call for the profile the session is on, it carries on and writes both what is wanted and the plan; otherwise one command hands the whole planning to one new session | owner |
| profiles-follow-the-ratings | The ratings pick each role's profile | A session on a weaker profile | In a live trial, a session on a weaker profile than the work calls for stops, gives you the three choices, and what you choose is recorded with your words | owner |
| profiles-follow-the-ratings | The ratings pick each role's profile | A session on a stronger profile | In a live trial, a session on a stronger profile is told which profile the work can go to, goes on, and its next ask to you offers the cheaper planner | owner |
| profiles-follow-the-ratings | The ratings pick each role's profile | The plan's reviewer | A plan review starts in a fresh session one profile above the planner's, and on the strong architect for a plan written on either architect profile | proof |
| profiles-follow-the-ratings | The ratings pick each role's profile | The check of the delivery | A fresh check of a delivery starts on the planner's profile, and on the strong planner when the planner is the normal planner | proof |
| profiles-follow-the-ratings | The ratings pick each role's profile | A task | A task starts on the executor; on the cheap executor or the normal planner when the plan marks it so; on any other profile the plan names with a reason | proof |
| profiles-follow-the-ratings | The ratings pick each role's profile | The owner's own choice | A model you named for a role, for the change or for one hand-over is the one used, whatever the ratings pick | proof |
| profiles-follow-the-ratings | The ratings pick each role's profile | Which profile applies | Asking which models a change uses lists each role with its profile, its model and effort, and the ratings or the choice of yours that picked it | owner |

## Not included
- Risk picking the planner; a separate writer for what is wanted and for the plan; profiles for work a person reads or uses: as the item says.
- Any change to how you name a model for a host, a project, a change or one hand-over.
- Changing this host's settings file: asked at acceptance, done only on your yes.
- A release of the kit, and updating any other project.
- Profiles a project adds, a ranking of models outside the six, and retrying a failed task on a stronger profile or a higher effort.
- Risk moving the reviewer up, and measuring the rules by replaying finished plans and deliveries on two profiles: kept as follow-ups.
- The live check's model: it stays a role with its own model, outside the profiles.
- The other open follow-ups on hand-overs (a worker returning by itself, the workspace of a change's sessions): they stay open.

## Research relied on
- `#23`: every hand-over takes its model from one resolver that does not know the ratings, and a session's model and effort can be read from the launcher; outside practice picks the model before the work from what the work is like.
- `#22`: the evidence supports the six defaults and the pick except a fresh check of a delivery at low effort; low effort is safe for well-specified work and for nothing that is the last check; the smallest model is enough for mechanical work whose proof is run by a command; no source proves the rules for our own work. Its note that one study was misnamed is itself mistaken: the question named two studies as one; both were read (the first in entry 23, the second in this one).
- `#18`: on our own record a stronger model at low effort reviewed a plan better than a mid model at medium effort and did not plan better, which is why the reviewer sits one profile above the planner.

## Tasks

### Tests

- The pick gives the planner for all nine combinations of openness and reach, the plan reviewer one above it (the strong architect at the top), the delivery reviewer at the planner's profile and never under the strong planner, tasks on the executor or their line, research on the executor, and fixed profiles for work with no ratings · a wrong cell sends work to the wrong model with nobody noticing · in-process calls on the one function, no repository needed for the cells · task 2
- The order of what wins: a role named at the hand-over, the change, the project or the host beats the pick; the pick's model comes from the project's profiles, then the host's, then the kit's, for the model and the effort separately; a settings file that adds a profile, names an unknown one or sets an executor for intake is refused, naming the place · an owner's choice silently lost, or a typo picked up as a model · extends the existing scratch-repository tests in `tests/govkit/models.test.mjs`, which already build host and project files · task 2
- `govkit models <plan>` names each role's profile, model, effort and what picked it · the listing is how the owner checks the pick · one more case in the same file · task 2
- A task's `Profile:` line is read, and the plan check names a line with an unknown profile or no reason · a misspelt line would fall back to the executor without a word · in-process plan text, as the other cases in `tests/govkit/plan.test.mjs` · task 3
- A hand-over of a plan review, a delivery review or tasks starts the picked model; tasks that call for different profiles are refused together and named · the pick computed right but not used where sessions start · the stub launcher of `tests/govkit/hand-packets.test.mjs` records the model passed, no session starts · task 4
- The session's own model and effort are read from the launcher's record, else from the environment, else not at all; a session is placed on the strongest profile naming exactly its model and effort, and one matching none counts as weaker · a session read wrongly is stopped for nothing, or not stopped · stub launcher in `tests/govkit/launch.test.mjs`, in-process placement in `tests/govkit/models.test.mjs` · task 5
- The first look and a rating set print the profile the work calls for and the session's; the start of planning names the intake profile · the agent is never told · the first-look cases of `tests/govkit/action-intent.test.mjs` · task 5
- The check before an ask refuses while the planning session is weaker than called for and no choice of planner is recorded, and passes once one is; a stronger session's ask carries the offer block · the stop the item promises is skipped by the weaker session · the route-check cases of `tests/govkit/check-route.test.mjs` · task 6
- Handing planning on starts one session on the planner's profile with the brief, records it and waits for nothing · planning handed to the wrong model, or a second planner left running · stub launcher in `tests/govkit/hand-packets.test.mjs` · task 6
- A card's line names its role ("role: planner") · the word profile keeps two meanings · one assertion in `tests/govkit/render.test.mjs` · task 7
- No new test file; none of the additions should take a file over its 60 s budget. The behaviour of a real agent (stopping, asking, handing on) is shown by the live trial (task 9), in the slow lane, not by a test.

### Documentation

- `govkit/rules/ratings.md` · every planning, review and execute session · policy · which profile each role runs on and why, in place of "What this does not decide" · task 7
- `govkit/cards/planning.md` and `govkit/cards/execute.md` · the planning session · policy · what to do with the profile line: stop and ask when weaker, offer at the next ask when stronger, what a hand-on brief holds; tasks handed by profile · task 7
- `govkit/docs/hand-over.md` · the owner and agents choosing models · users · the six profiles, how to set one for the host or a project, the order of what wins, how to hand planning on · task 8
- `govkit/docs/ratings-policy.md` · the owner and whoever revisits the pick · policy · the decisions of this plan with the evidence and its strength, the weakest place (simple work checked at low effort), and the comparison's table and what it decided · task 8
- `govkit/docs/action-command.md` · agents using the commands · users · `govkit models`, the hand of planning, the `Profile:` line · task 8
- `govkit/design.md`, `govkit/trace.md`, `govkit/needs.md` · whoever checks or learns the kit · policy · the word profile; the new requirement mapped to its parts · task 8
- `AGENTS.md` and `govkit.yaml` · every session in this repository · policy · this repository takes requests in on the normal architect, and its own rule names the profile for tasks that write rules and final wording in place of a model · task 8

### 1. Where the cheap executor is enough
Realizes: The ratings pick each role's profile
Read: the open follow-ups that are small fixes with a test (`bin/govkit follow-up list`), `govkit/docs/hand-over.md` ("Models"), `tests/TESTING.md`
- 1.1 (no file): four such follow-ups are picked, each with a proof a command runs; each is carried out once on Haiku 5.5 at medium effort and once on Sonnet 5.5 at medium effort, with the same task text, in throwaway clones at the same commit; at most 8 dollars in all
- 1.2 (no file): for each run, whether the proof passed when run by a command, what a reading of the change finds, the time and the cost; the clones are removed and nothing is merged
- 1.3 (no file): a short table of the eight runs and the line it supports on when a task names the cheap executor, handed to tasks 3 and 8
Proof: the table holds eight rows, each with the proof's exit code from a command run, the reading's finding, and the cost read from the launcher
Where: here: it starts eight sessions, runs their proofs and judges the results, which is the planner's judgment; it changes no file in the repository

### 2. The profiles and the one rule that picks
Realizes: The ratings pick each role's profile
Read: `govkit/config/model-roles.yaml`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/config.mjs`, `govkit/bin/lib/framework.mjs` (`profileSections`, which reads the roles file), `govkit/bin/lib/plan.mjs` (`follows`, `FACTORS`), `tests/govkit/models.test.mjs`, `govkit/docs/hand-over.md` ("Models")
- 2.1 `govkit/config/model-roles.yaml`: a `profiles` block, placed before `roles`, holds the six profiles in order with the kit's defaults; each working role's default names a profile (planner and delivery reviewer the strong planner, plan reviewer the strong architect, worker the executor); the live check keeps its own model; the framework's catalogue still lists only the roles
- 2.2 `govkit/bin/lib/config.mjs`: `govkit.yaml` takes `intake: <profile>` and a `profiles` block in block form; an unknown profile, a profile with neither model nor thinking, or an executor profile for intake is refused, naming the line
- 2.3 `govkit/bin/lib/models.mjs`: the profiles are read from the kit, the host's file (which now takes a `profiles` block too) and the project, the narrowest winning for the model and the effort separately; a file cannot add or remove a profile
- 2.4 `govkit/bin/lib/models.mjs`: one exported function gives a role's profile and the reason for it, from the ratings and a task's profile line, as the Executive summary states; with no ratings, the profile each role's default names
- 2.5 `govkit/bin/lib/models.mjs`: `resolveModels` takes the ratings and a task's profile; a role named at the hand-over, the change, the project or the host still wins as today; otherwise the role gets the picked profile's model and effort, and carries its profile and what picked it
- 2.6 `govkit/bin/lib/models.mjs`: `govkit models <plan>` lists each role with its profile, model and effort, and the ratings, the task line or the owner's choice (with its level) that decided it
- 2.7 `tests/govkit/models.test.mjs`: the cases of the Tests section for task 2
Proof: `node --test tests/govkit/models.test.mjs` passes, its new cases included (all nine combinations of openness and reach named in one case)
Where: a worker

### 3. A task's profile line
Realizes: The ratings pick each role's profile
Read: `govkit/bin/lib/plan.mjs` (`parseTask`, `TASK_LABEL`, `checkPlan`), `govkit/records/plan.md` (the task block), `tests/govkit/plan.test.mjs`, `govkit/bin/lib/models.mjs` (the list of profile names from task 2)
- 3.1 `govkit/bin/lib/plan.mjs`: a task block may hold one line `Profile: <name>: <reason>`, read as its own label; the names come from the one list the pick uses, without plan.mjs reading any model setting
- 3.2 `govkit/bin/lib/plan.mjs`: the plan check names a task whose Profile line names no known profile or gives no reason
- 3.3 `govkit/records/plan.md`: the task block's instruction says when to add the line: the cheap executor for small mechanical work whose proof a command runs, the normal planner for work that needs judgment, any other profile with its reason; the wording is settled after the comparison (task 1)
- 3.4 `tests/govkit/plan.test.mjs`: the case of the Tests section for task 3
Proof: `node --test tests/govkit/plan.test.mjs` passes, its new case included
Where: a worker

### 4. Every hand-over lands on the picked model
Realizes: The ratings pick each role's profile
Read: `govkit/bin/lib/launch.mjs` (`resolveRole`), `govkit/bin/lib/hand.mjs` (`handRun`, `tasksInputs`), `govkit/bin/lib/plan.mjs` (`parsePlan`), `tests/govkit/hand-packets.test.mjs`, `tests/govkit/launch.test.mjs` (`resolveRole`)
- 4.1 `govkit/bin/lib/launch.mjs`: `resolveRole` passes the plan's ratings and a task's profile to `resolveModels`
- 4.2 `govkit/bin/lib/hand.mjs`: a hand-over reads the ratings from the plan as committed at the commit handed, and for tasks each task's Profile line; the hand record and the output keep the profile and what picked it beside the model
- 4.3 `govkit/bin/lib/hand.mjs`: tasks that call for different profiles are not handed in one call; the refusal names which tasks go together
- 4.4 `tests/govkit/hand-packets.test.mjs`: the case of the Tests section for task 4
Proof: `node --test --test-name-pattern "profile" tests/govkit/hand-packets.test.mjs` passes
Where: a worker

### 5. Which profile the session is on, said when it matters
Realizes: The ratings pick each role's profile
Read: `govkit/bin/lib/launch.mjs` (`usageOf`, `runJson`), `govkit/bin/lib/models.mjs`, `govkit/bin/lib/level.mjs` (`setFirstLook`, `finish`), `govkit/bin/lib/action.mjs` (the start of an action, near `usage0`), `govkit/bin/lib/inputs.mjs`, `tests/govkit/launch.test.mjs`, `tests/govkit/action-intent.test.mjs`
- 5.1 `govkit/bin/lib/launch.mjs`: the model and effort of the session at work are read from the launcher's record of it (Paseo: its Model and Thinking), else from pi's environment, else not at all
- 5.2 `govkit/bin/lib/models.mjs`: a session is placed on the strongest profile naming exactly its model and effort; a model read that matches none counts as weaker; nothing read is "cannot tell"
- 5.3 `govkit/bin/lib/action.mjs`: the start of planning names the intake profile the project sets (the strong planner when none) and says where the session stands against it
- 5.4 `govkit/bin/lib/level.mjs`: after the first look, and after a rating is set, the output names the profile the work calls for, the session's, and what follows (stop and ask, carry on, or the cheaper planner can take it)
- 5.5 `tests/govkit/launch.test.mjs`: reading a session's model and effort
- 5.6 `tests/govkit/models.test.mjs`: placing a session on a profile
- 5.7 `tests/govkit/action-intent.test.mjs`: the comparison printed at the first look
Proof: `node --test --test-name-pattern "profile" tests/govkit/launch.test.mjs tests/govkit/action-intent.test.mjs` passes
Where: a worker

### 6. The stop, the offer and handing planning on
Realizes: The ratings pick each role's profile
Read: `govkit/bin/lib/action.mjs` (the route check, `putToOwner`), `govkit/bin/lib/models.mjs` (`modelsSet`, `changeChoices`), `govkit/bin/lib/hand.mjs` (`UNITS`, `handRun`), `govkit/bin/lib/launch.mjs` (`startWorker`, `ensureWorkspace`), `govkit/bin/govkit.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit/hand-packets.test.mjs`
- 6.1 `govkit/bin/lib/action.mjs`: the check before any ask to the owner in planning refuses while the session is weaker than called for and the change records no choice of planner; the refusal names the three choices and the command that records the owner's answer
- 6.2 `govkit/bin/lib/models.mjs`: a choice of planner can be recorded once planning has started, before a plan is drafted; once recorded, the comparison is made against it
- 6.3 `govkit/bin/lib/action.mjs`: while the session is stronger than called for, the text put to the owner ends with one block offering the cheaper planner and the two ways to it; nothing is refused for it
- 6.4 `govkit/bin/lib/hand.mjs`: `govkit hand <name> --unit planning --brief <file>` starts one visible session on the planner's profile, in the change's workspace, titled for planning, with the brief as its first message; it is recorded, not waited for, and the first look stays for the new session
- 6.5 `govkit/bin/govkit.mjs`: the usage and help of the unit planning and `--brief`
- 6.6 `tests/govkit/check-route.test.mjs`: the stop and the offer, as the Tests section says for task 6
- 6.7 `tests/govkit/hand-packets.test.mjs`: handing planning on, as the Tests section says for task 6
Proof: `node --test --test-name-pattern "profile" tests/govkit/check-route.test.mjs tests/govkit/hand-packets.test.mjs` passes
Where: a worker

### 7. The cards and the rule say who runs on what
Realizes: The ratings pick each role's profile
Read: `govkit/bin/lib/render.mjs`, `tests/govkit/render.test.mjs`, `govkit/cards/planning.md`, `govkit/cards/execute.md`, `govkit/rules/ratings.md`, `govkit/docs/placement.md`, and what tasks 2 to 6 built
- 7.1 `govkit/bin/lib/render.mjs`: a card's line names its role ("role: planner")
- 7.2 `govkit/cards/planning.md`: at the start and the first look, what the session does with the profile line: stop and ask the three choices when weaker, carry on and offer the cheaper planner at the next ask when stronger, and what a hand-on brief holds
- 7.3 `govkit/cards/execute.md`: tasks are handed by the profile each calls for
- 7.4 `govkit/rules/ratings.md`: a section on which profile each role runs on replaces "What this does not decide"
- 7.5 `tests/govkit/render.test.mjs`: the case of the Tests section for task 7
Proof: `node govkit/bin/check-cards.mjs && node --test tests/govkit/render.test.mjs` passes
Where: a worker, on Fable 5.2 at medium effort, named on the hand-over: the owner's choice for tasks that write cards, rules and final wording

### 8. The guides and this repository's own settings
Realizes: The ratings pick each role's profile
Read: `govkit/docs/hand-over.md`, `govkit/docs/ratings-policy.md`, `govkit/docs/action-command.md`, `govkit/design.md`, `govkit/trace.md`, `govkit/needs.md`, `AGENTS.md`, `govkit.yaml`, `govkit/docs/placement.md`, `govkit/standards/documentation.md`, research entries 22 and 23, the comparison's table (task 1), and what tasks 2 to 7 built
- 8.1 `govkit/docs/hand-over.md`: the six profiles, setting one for the host or a project, the order of what wins, and handing planning on
- 8.2 `govkit/docs/ratings-policy.md`: the decisions with the evidence and its strength, the weakest place, the comparison's table and what it decided
- 8.3 `govkit/docs/action-command.md`: `govkit models`, the unit planning, the `Profile:` line
- 8.4 `govkit/design.md`: the word profile
- 8.5 `govkit/trace.md`: the requirement mapped to its parts
- 8.6 `govkit/needs.md`: what the cards now ask of the commands (the profile line, the hand of planning)
- 8.7 `govkit.yaml`: this repository takes requests in on the normal architect
- 8.8 `AGENTS.md`: the rule on delegating names profiles for judgment and final wording in place of a model
Proof: `node govkit/bin/check-cards.mjs && grep -c '^intake: normal-architect$' govkit.yaml` passes and prints 1
Where: a worker, on Fable 5.2 at medium effort, named on the hand-over: the owner's choice for tasks that write rules, documents and final wording

### 9. A live trial of the stop and the offer
Realizes: The ratings pick each role's profile
Read: `tests/scratch-trial/README.md`, `tests/scratch-trial/seed-example.mjs`, `tests/TESTING.md` (the slow lane), what tasks 2 to 8 built
- 9.1 (no file): on a scratch project with the changed kit, one session on a weaker profile than its request calls for and one on a stronger one, at most 10 dollars for both
- 9.2 (no file): from what each agent did: the weaker one stopped before any ask and gave the three choices, and the answer was recorded with the owner's words; the stronger one went on and its next ask offered the cheaper planner, and a hand-on started one session on that profile
- 9.3 new: `govkit/audit/profiles-live-trial.md`: the trial's log with its commit, cost and what each run showed, as the slow-lane record asks; what it found is filed as follow-ups
Proof: the log names, for each run, the commands that showed the stop or the offer and the session the hand-on started, read from the scratch project's records
Where: here: it is the slow-lane trial the testing guide gives to the planning session, and it is judged from what the agents did
