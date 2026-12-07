# Plan: profiles

Items: profiles-follow-the-ratings
Risk: middle: it changes which model plans and reviews every piece of work, and a normal planner's plan is reviewed on a weaker model than today; a wrong pick shows on each hand-over and in the listing, and reverting undoes it
Openness: high: set by the owner: openness is high because the criteria themselves are extremely undefined
Reach: high: a few parts that depend on each other: the model settings and their resolver, the hand-over, the start and check of planning, the plan's task block, and the texts that describe them · raised: the plan review found it: the resolver every hand-over uses and the check every ask runs are parts everything uses

## Executive summary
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

## Parts affected
- `govkit/config/model-roles.yaml`: the six profiles with the kit's defaults, in order; each role's default names a profile in place of a model · used by: `govkit/bin/lib/models.mjs`, and every project through an update
- `govkit/bin/lib/models.mjs`: reads the profiles from the kit, the host and the project; the one rule that picks a role's profile from the ratings and a task's line; places a session on the ladder of profiles; `govkit models` names profile and what picked it; a choice can be recorded once planning has started · used by: `govkit/bin/lib/launch.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/govkit.mjs`
- `govkit/bin/lib/config.mjs`: the project settings take `profiles` and `intake` · used by: `govkit/bin/lib/models.mjs` and every command that reads the settings
- `govkit/bin/lib/launch.mjs`: passes the ratings and the task's profile on when a role is resolved; reads the model and effort of the session at work · used by: `govkit/bin/lib/hand.mjs`
- `govkit/bin/lib/hand.mjs`: a hand-over gives the ratings and the task's line to the pick; tasks that call for different profiles are not handed together; planning can be handed on, one way · used by: the cards `planning`, `plan-review`, `execute`, `delivery-review`
- `govkit/bin/lib/plan.mjs`: a task may hold a `Profile:` line, which the plan check reads: a known profile and a reason · used by: `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/record-cmd.mjs`
- `govkit/bin/lib/level.mjs`: after the first look and after a rating is set, says which profile the work calls for and which the session is on · used by: `govkit/bin/govkit.mjs`
- `govkit/bin/lib/action.mjs`: the start of planning names the intake profile and says where the session stands against it; the check before an ask refuses while the planning session is on a weaker profile than called for and no choice of the owner's covers it, and adds the offer to an ask from a stronger session · used by: every route
- `govkit/bin/lib/render.mjs`: a card's line that names its role says "role", so that "profile" has one meaning · used by: `govkit start`
- `govkit/bin/govkit.mjs`: the usage and help of the changed commands · used by: `bin/govkit`
- `govkit/records/plan.md`: the task block's instruction for the `Profile:` line · used by: the plan draft and the plan check
- `govkit/cards/planning.md`: what to do with the profile line at the first look: stop and ask when weaker, hand on or carry on when stronger · used by: the planning session
- `govkit/cards/execute.md`: tasks are handed by the profile each calls for · used by: the planning session
- `govkit/rules/ratings.md`: a section on which profile each role runs on, in place of "What this does not decide", and the sentence on a fresh delivery reviewer's model · used by: planning, both reviews and execute
- `govkit/rules/always.md`: rule 6 allows planning handed on with the kit's command · used by: every session, through the block rendered into a project's `AGENTS.md`
- `govkit/docs/`: `ratings-policy.md` (the decisions and their reasons), `hand-over.md` (the profiles, their settings, handing planning on), `action-command.md`, `install-and-update.md` ("Choosing models") · used by: the owner and agents using the commands
- `govkit/design.md`, `govkit/trace.md`, `govkit/needs.md`: the word profile, and the new requirement mapped to its parts · used by: whoever checks or learns the kit
- `AGENTS.md`: this repository's own part names profiles, and its block of the kit's rules is rendered again from the changed rule; `govkit.yaml` is not changed by this change · used by: every session in this repository
- `govkit/audit/profiles-live-trial.md` (new): the log of the live trial · used by: whoever reads what the trial showed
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
| The pick | one function in `govkit/bin/lib/models.mjs` | planner: by openness and reach · plan reviewer: the strong planner for a normal planner's plan, the strong architect for every other · delivery reviewer: the planner's, at least the strong planner · task: executor, or the task's `Profile:` line · research: executor |
| Order of what wins | `govkit/bin/lib/models.mjs` | one hand-over's option, your choice for the change, a role named in the project, a role named for the host, then the picked profile, whose model comes from the project's `profiles`, then the host's, then the kit's |
| Which models | `govkit models <plan>` | `- plan-reviewer: strong architect · claude-bridge/claude-fable-5-2 · medium · the plan is above a normal planner's (openness middle, reach middle)` |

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
- **Why:** The requirement that you choose each role's model keeps every choice you can make today; the item changes only its scenario for a role you chose nothing for.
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
- **Choice:** Three things. A fresh session that checks a delivery is never on a weaker profile than the strong planner. No plan is reviewed at low effort: the strong planner reviews a normal planner's plan and the strong architect every other, so the normal architect only takes in and plans. The strong planner is Opus at medium effort. Nothing else in the defaults or the pick is changed: the evidence supports the rest or leaves it undecided.
- **Why:** In the one preregistered study of review effort, Opus at low effort accepted two in three wrong patches, and nearly all of the gain came from low to medium; our own replay of a plan review showed the same step on the reviewer's own model (eight of eight known faults found at medium, five at low), which the plan review of this plan raised against its first version. Low effort lost little on well-specified work and much on open work, which is what the pick already keeps off the normal planner.
- **Rejected:** Risk moving the reviewer up a step, and a higher effort for long tasks: the evidence for each is weak, and a plan can already name a profile for a task. Measuring the rules on our own record first: at our volume routine records show only large differences; a paired replay is the cheap design and is left as a follow-up.

### Haiku against Sonnet on our own tasks
- **Choice:** Four small tasks taken from the open follow-ups that are small fixes with a test, each handed with the same task text to the cheap executor and to the executor, in throwaway copies of the repository at the same commit. For each run: did the proof pass when run by a command, what does the planner's reading of the change find, how long and how much. Nothing from the runs is merged. The outcome is a short table in the policy guide and the wording of when a task names the cheap executor.
- **Why:** You asked for it, and the outside evidence on the smallest model is the vendor's own or from blogs; eight runs on our own kind of task is the cheapest evidence that bears on the one line a planner has to judge.
- **Rejected:** Running this change's own tasks twice: its tasks build on each other, so a second run has no clean starting point. A larger sample: at about 700 tasks an arm for a small difference, only a large difference can be seen either way, and four pairs show that.

### Which profile a session is on
- **Choice:** The kit reads the model and effort of the session at work from the launcher's record of it, or from the session's own environment where there is no launcher. The session counts as at least a profile when it runs that profile's model at that profile's effort or a higher one, or does so for a stronger profile; the efforts are ordered as the launcher orders them. A model that can be read and that no profile names counts as weaker. When nothing can be read, the kit says that it cannot tell and names the profile called for; the work goes on.
- **Why:** Only efforts are ordered, which every provider already does; no model family is ranked against another. A session at a higher effort than its profile is then never stopped as weaker. An unknown model planning unasked is the case the stop exists for, while a host that reports nothing should not stop on every piece of work.
- **Rejected:** An exact match of model and effort: a session on Opus or Fable at high effort would be stopped and told it is weaker. Ranking model families so that any session can be placed: a table to maintain for a rare case. Having the agent declare its own profile: it is the weaker session that would get it wrong.

### The stop for a weaker session
- **Choice:** When planning starts, the kit says where the session stands against the intake profile and stops nothing: no ratings exist yet. From the first look on, the profile called for is the planner's by the ratings. While the session is weaker than that and no answer of yours covers it, the check before any ask refuses and names the three choices. Each of your three answers is recorded the same way, as your choice of planner model for this change with your words: the session's own model to carry on, the called-for model when the session is changed or the work is handed on. The record keeps the profile that was called for when you answered. Your answer covers that profile and every weaker one; when a rating is raised and a stronger profile is called for, the check refuses again.
- **Why:** The record and its command exist; one refusal in a check that every ask already runs holds the stop. An answer given for simpler work is not an answer for harder work.
- **Rejected:** A new record for the answer; refusing every command while the session is weaker, which would also stop the reading and research that harm nothing; a stop before the first look, which in a project that takes requests in on an architect would stop most sessions before they know what the work is.

### Changing the session's model comes first
- **Choice:** Of the three choices, changing the model of the session at work is named first and recommended, for a weaker session and in the offer from a stronger one. The planning card tells the agent to make the change itself with the launcher's own tool where it has one, then to run the comparison again, which reads the session's record and says which profile it is now on. Where the agent cannot, it tells you how to change it. The kit's command does not change a session's model.
- **Why:** You said it should be standard practice. This session did it on your yes: Paseo changed the model between two turns, the record and the session's environment both showed the new model on the next turn, and nothing learned was lost. A hand-on starts from a brief; a change costs one re-reading of the context.
- **Rejected:** The kit's command making the change: Paseo's command line changes only the effort, and the model only through its tool for agents, so the kit would promise what it cannot do on every host.

### The offer from a stronger session
- **Choice:** While the planning session is on a stronger profile than called for, the check before an ask adds one block to the text you are shown: the profile the work can go to, and the two ways to get there, changing this session's model first. It refuses nothing. Your answer is recorded like any choice of planner for the change.
- **Why:** You asked that it be offered at the next stop that is due anyway, with whatever else is asked; the check already composes that text.
- **Rejected:** A stop of its own: one more interruption to save money on work that is already safe.

### Handing the planning on
- **Choice:** `govkit hand <name> --unit planning --brief <file>` starts one visible session on the planner's profile, in the place the change's sessions go, named for planning, with the brief as its first message. It is not waited for and returns nothing; the first session writes nothing more for that work, and the new session owns the change to its end. The first look stays in the start record for the new session. The always-on rule on who owns a change says so, as its one exception.
- **Why:** A stronger session told that the work can go to a cheaper planner needs a way to send it, and you asked that every session be started through the kit and be visible.
- **Rejected:** A packet and a result as for a worker: a planner owns the work to its end and reports to you, not to the session that started it. The requirement that a worker returns to the planning session is untouched: it covers tasks, research and reviews.

### The effort is checked before the build
- **Choice:** Before task 2, one prompt that needs reasoning is started through the launcher three times at low and three times at medium effort, on Opus 5.5 and on Fable 5.2, and the reasoning tokens each run used are read from its session log. The effort counts as arriving when every medium run of a model used more reasoning than every low run of it, or the medium runs used at least half as much again on average. If not, the build does not start and you are asked.
- **Why:** Two pairs of profiles differ only in effort, and the plan review found that nothing showed the effort arrives. No log reports the effort the model got, only the setting it was sent and the reasoning it used, so the reasoning used is the only sign there is.
- **Rejected:** Trusting the launcher's own record of the setting: it shows what was asked for, not what the model got. One run at each effort: the counts can be equal by chance.

### The words on a card
- **Choice:** The line a card prints as "profile: planner" says "role: planner".
- **Why:** After this change "profile" means one of the six; the card names a role.
- **Rejected:** Renaming the field inside the cards and the card schema: more files for the same effect.

### Proof by trial
- **Choice:** One live trial of two runs on a scratch project with the changed kit: a session on a weaker profile than its request calls for, and a session on a stronger one. Unlike the earlier scratch trials it runs through Paseo, in a workspace made for the trial, because the session's model is read from Paseo and the hand-on must start a real session; every session it starts is archived and the workspace and the scratch folder are removed afterwards. Judged from what the agent did. At most 10 dollars.
- **Why:** Whether an agent stops, asks the three choices and hands on is behaviour that no test of a command can show.
- **Rejected:** A run for each role's pick: those are fixed by the function and shown by its tests.

## Risks and assumptions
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

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| profiles-follow-the-ratings | The ratings pick each role's profile | The profiles | The kit lists six profiles in order, each with a model and an effort, and a line in your host's or a project's settings changes one | proof |
| profiles-follow-the-ratings | The ratings pick each role's profile | Intake | A session that takes in a request is told which profile this project names for intake, before it rates the work | proof |
| profiles-follow-the-ratings | The ratings pick each role's profile | The planner | The planner picked is the normal planner, the strong planner or the strong architect, by the ratings for openness and reach only, for all nine combinations | proof |
| profiles-follow-the-ratings | The ratings pick each role's profile | One planner | When the ratings call for the profile the session is on, it carries on and writes both what is wanted and the plan; otherwise one command hands the whole planning to one new session | owner |
| profiles-follow-the-ratings | The ratings pick each role's profile | A session on a weaker profile | In a live trial, a session on a weaker profile than the work calls for stops, gives you the three choices, and what you choose is recorded with your words; that it stops again after a rating is raised past the profile you answered for is shown by a test | owner |
| profiles-follow-the-ratings | The ratings pick each role's profile | A session on a stronger profile | In a live trial, a session on a stronger profile is told which profile the work can go to, goes on, and its next ask to you offers the cheaper planner | owner |
| profiles-follow-the-ratings | The ratings pick each role's profile | Where a session stands | A session on a profile's model at a higher effort counts as at least that profile; one on a model no profile names counts as weaker; one whose model cannot be read is told and not stopped | proof |
| profiles-follow-the-ratings | The ratings pick each role's profile | Changing the session's model | In a live trial, on your choice the agent changes its own session's model, carries on, and the kit names the profile it is on afterwards | owner |
| profiles-follow-the-ratings | The ratings pick each role's profile | The plan's reviewer | A plan review starts in a fresh session on the strong planner for a normal planner's plan, and on the strong architect for every other plan | proof |
| profiles-follow-the-ratings | The ratings pick each role's profile | The check of the delivery | A fresh check of a delivery starts on the planner's profile, and on the strong planner when the planner is the normal planner | proof |
| profiles-follow-the-ratings | The ratings pick each role's profile | A task | A task starts on the executor; on the cheap executor or the normal planner when the plan marks it so; on any other profile the plan names with a reason | proof |
| profiles-follow-the-ratings | The ratings pick each role's profile | The owner's own choice | A model you named for a role, for the change or for one hand-over is the one used, whatever the ratings pick | proof |
| profiles-follow-the-ratings | The ratings pick each role's profile | Which profile applies | Asking which models a change uses lists each role with its profile, its model and effort, and the ratings or the choice of yours that picked it | owner |
| profiles-follow-the-ratings | The owner chooses which model each role uses | Nothing chosen | With no role named anywhere, a hand-over runs on the profile the ratings pick, and on the role's default profile when the work has no ratings | proof |
| profiles-follow-the-ratings | The owner chooses which model each role uses | Chosen for the host | Unchanged: a role named in the host's settings is used in place of the pick, unless the project or the change names another | proof |
| profiles-follow-the-ratings | The owner chooses which model each role uses | Chosen for a project | Unchanged: a role named in a project's settings is used in place of the pick, and an update keeps it | proof |
| profiles-follow-the-ratings | The owner chooses which model each role uses | Chosen for one change | Unchanged: a role you name for a change is used for every later hand-over of that role, and recorded with your words | proof |
| profiles-follow-the-ratings | The owner chooses which model each role uses | Chosen for one hand-over | Unchanged: a model named for one hand-over is used for it, and nothing else changes | proof |
| profiles-follow-the-ratings | The owner chooses which model each role uses | Which model applies | Asking which models a project or a change uses names each role's model and effort and where each was chosen, now with its profile | proof |
| profiles-follow-the-ratings | The owner chooses which model each role uses | A model the host does not offer | Unchanged: a hand-over to a model the host does not offer is refused, also when a profile named it | proof |
| profiles-follow-the-ratings | The owner chooses which model each role uses | A choice that cannot be read | Unchanged: a malformed choice is refused, naming the place; a malformed profile block is refused the same way | proof |

## Not included
- Risk picking the planner; a separate writer for what is wanted and for the plan; profiles for work a person reads or uses: as the item says.
- Any change to how you name a model for a host, a project, a change or one hand-over.
- Changing this host's settings file: asked at acceptance, done only on your yes.
- This repository's own intake line in `govkit.yaml`: added by a small change after the merge, when the main branch's kit knows the setting.
- A release of the kit, and updating any other project.
- Profiles a project adds, a ranking of models outside the six, and retrying a failed task on a stronger profile or a higher effort.
- The kit's command changing a session's model: the agent does it with the launcher's tool, or you do.
- Risk moving the reviewer up, and measuring the rules by replaying finished plans and deliveries on two profiles: kept as follow-ups.
- The live check's model: it stays a role with its own model, outside the profiles.
- The other open follow-ups on hand-overs (a worker returning by itself, the workspace of a change's sessions): they stay open.

## Research relied on
- `#24`: every hand-over takes its model from one resolver that does not know the ratings, and a session's model and effort can be read from the launcher; outside practice picks the model before the work from what the work is like.
- `#23`: the evidence supports the six defaults and the pick except a review at low effort; low effort is safe for well-specified work and for nothing that is the last check; the smallest model is enough for mechanical work whose proof is run by a command; no source proves the rules for our own work, and nothing shows that the effort set reaches the model.
- `#18`: on our own record a stronger model at low effort reviewed a plan better than a mid model at medium effort and did not plan better; the same model found eight of eight known faults in a plan at medium effort and five at low, which is why no plan review runs at low effort.

## Tasks

### Tests

- The pick gives the planner for all nine combinations of openness and reach, the plan reviewer (the strong planner for a normal planner's plan, the strong architect for every other), the delivery reviewer at the planner's profile and never under the strong planner, tasks on the executor or their line, research on the executor, and fixed profiles for work with no ratings · a wrong cell sends work to the wrong model with nobody noticing · in-process calls on the one function, no repository needed for the cells · task 2
- The order of what wins: a role named at the hand-over, the change, the project or the host beats the pick; the pick's model comes from the project's profiles, then the host's, then the kit's, for the model and the effort separately; a settings file that adds a profile, names an unknown one or sets an executor for intake is refused, naming the place · an owner's choice silently lost, or a typo picked up as a model · extends the existing scratch-repository tests in `tests/govkit/models.test.mjs`, which already build host and project files · task 2
- `govkit models <plan>` names each role's profile, model, effort and what picked it, and in one line the profile the session at work is on against the one called for · the listing is how the owner checks the pick · one more case in the same file · task 2
- A task's `Profile:` line is read, and the plan check names a line with an unknown profile or no reason · a misspelt line would fall back to the executor without a word · in-process plan text, as the other cases in `tests/govkit/plan.test.mjs` · task 3
- A hand-over of a plan review, a delivery review or tasks starts the picked model, and is refused when the host does not offer the model a profile names; tasks that call for different profiles are refused together and named · the pick computed right but not used where sessions start · the stub launcher of `tests/govkit/hand-packets.test.mjs` records the model passed, no session starts · task 4
- The session's own model and effort are read from the launcher's record, else from the environment, else not at all; a session counts as at least a profile on that profile's model at its effort or a higher one, a model no profile names counts as weaker, and nothing read is "cannot tell" · a session read wrongly is stopped for nothing, or not stopped · stub launcher in `tests/govkit/launch.test.mjs`, in-process placement in `tests/govkit/models.test.mjs` · task 5
- The first look and a rating set print the profile the work calls for and the session's; the start of planning names the intake profile · the agent is never told · the first-look cases of `tests/govkit/action-intent.test.mjs` · task 5
- The check before an ask refuses while the planning session is weaker than called for and no choice of planner is recorded, passes once one is, and refuses again when a rating is raised past the profile the answer was given for; nothing is refused before the first look; a stronger session's ask carries the offer block until a choice of planner is recorded, and not after · the stop the item promises is skipped by the weaker session · the route-check cases of `tests/govkit/check-route.test.mjs` · task 6
- Handing planning on starts one session on the planner's profile with the brief, records it and waits for nothing · planning handed to the wrong model, or a second planner left running · stub launcher in `tests/govkit/hand-packets.test.mjs` · task 6
- A card's line names its role ("role: planner") · the word profile keeps two meanings · one assertion in `tests/govkit/render.test.mjs` · task 7
- The new cases of tasks 4, 5 and 6 carry the word "profile" in their names, since their proofs select by it.
- No new test file; none of the additions should take a file over its 60 s budget. The everyday run was last measured at about 160 s against its 180 s target; the new cases on scratch repositories may take it over, which is reported and fails nothing. The behaviour of a real agent (stopping, asking, handing on) is shown by the live trial (task 9), in the slow lane, not by a test.

### Documentation

- `govkit/rules/ratings.md` · every planning, review and execute session · policy · which profile each role runs on and why, in place of "What this does not decide"; the sentence on a fresh delivery reviewer's model · task 7
- `govkit/rules/always.md` and its block in `AGENTS.md` · every session · policy · planning handed on with the kit's command is the one exception to one session owning a change · task 7
- `govkit/cards/planning.md` and `govkit/cards/execute.md` · the planning session · policy · what to do with the profile line: stop and ask when weaker, offer at the next ask when stronger, change the session's own model first and how, what a hand-on brief holds; tasks handed by profile · task 7
- `govkit/docs/hand-over.md` · the owner and agents choosing models · users · the six profiles, how to set one for the host or a project, the order of what wins, how to hand planning on · task 8
- `govkit/docs/ratings-policy.md` · the owner and whoever revisits the pick · policy · the decisions of this plan with the evidence and its strength, the weakest place (simple work checked at low effort), and the comparison's table and what it decided · task 8
- `govkit/docs/install-and-update.md` · whoever installs the kit or sets a host · users · "Choosing models" names `profiles` and `intake` beside `models` · task 8
- `govkit/docs/action-command.md` · agents using the commands · users · `govkit models`, the hand of planning, the `Profile:` line · task 8
- `govkit/design.md`, `govkit/trace.md`, `govkit/needs.md` · whoever checks or learns the kit · policy · the word profile; the new requirement mapped to its parts · task 8
- `AGENTS.md` · every session in this repository · policy · its own rule names the profile for tasks that write rules and final wording in place of a model (task 7); it does not yet say that this repository takes requests in on the normal architect, which comes with the settings line after the merge

### 1. Two checks before the build: the effort arrives, and where the cheap executor is enough
Realizes: The ratings pick each role's profile
Read: the open follow-ups that are small fixes with a test (`bin/govkit follow-up list`), `govkit/docs/hand-over.md` ("Models"), `govkit/bin/lib/launch.mjs` (`startWorker`, `usageOf`), `tests/TESTING.md`
- 1.1 (no file): one prompt that needs reasoning is started with the launcher's own command (`paseo run`, as `startWorker` builds it) three times at low and three times at medium effort, on Opus 5.5 and on Fable 5.2; the reasoning tokens of each run are read from its pi session log (`usage.reasoning`); the effort arrives when every medium run of a model used more than every low run of it, or the medium runs at least half as much again on average; when it does not, no further task starts and the owner is asked
- 1.2 (no file): four small follow-ups are picked, each with a proof a command runs; each is carried out once on Haiku 5.5 at medium effort and once on Sonnet 5.5 at medium effort, started the same way with the same task text, in throwaway clones at the same commit; at most 8 dollars in all
- 1.3 (no file): for each run, whether the proof passed when run by a command, what a reading of the change finds, the time and the cost; the sessions are archived, the clones are removed and nothing is merged
- 1.4 (no file): a short table of the eight runs, handed to tasks 3 and 8. Written down before the runs: the line on mechanical work stays as planned when Haiku's proof passes on all four and the reading finds no fault that Sonnet's run does not have; otherwise the line is narrowed to the kind of task that passed, or to none
Proof: the twelve reasoning counts are listed with the verdict for each model, said to be a sign and not a proof; the table holds eight rows, each with the proof's exit code from a command run, the reading's finding, and the cost read from the launcher
Where: here: it changes no file; it is twenty short sessions started outside the plan's tasks, which the kit's hand-over cannot start, and reading their results is cheaper here than briefing a worker to do it

### 2. The profiles and the one rule that picks
Realizes: The ratings pick each role's profile
Read: `govkit/config/model-roles.yaml`, `govkit/bin/lib/models.mjs`, `govkit/bin/lib/config.mjs`, `govkit/bin/lib/framework.mjs` (`profileSections`, which reads the roles file), `govkit/bin/lib/plan.mjs` (`follows`, `FACTORS`), `tests/govkit/models.test.mjs`, `govkit/docs/hand-over.md` ("Models")
- 2.1 `govkit/config/model-roles.yaml`: a `profiles` block, placed before `roles`, holds the six profiles in order with the kit's defaults; each working role's default names a profile, used when the work has no ratings (planner and delivery reviewer the strong planner, plan reviewer the strong architect, worker the executor); the live check keeps its own model; the framework's catalogue still lists only the roles
- 2.2 `govkit/bin/lib/config.mjs`: `govkit.yaml` takes `intake: <profile>` and a `profiles` block in block form; an unknown profile, a profile with neither model nor thinking, or an executor profile for intake is refused, naming the line
- 2.3 `govkit/bin/lib/models.mjs`: the profiles are read from the kit, the host's file (which now takes a `profiles` block too) and the project, the narrowest winning for the model and the effort separately; a file cannot add or remove a profile
- 2.4 `govkit/bin/lib/models.mjs`: one exported function gives a role's profile and the reason for it, from the ratings and a task's profile line, as the Executive summary states; with no ratings, the profile each role's default names
- 2.5 `govkit/bin/lib/models.mjs`: `resolveModels` takes the ratings and a task's profile; a role named at the hand-over, the change, the project or the host still wins as today; otherwise the role gets the picked profile's model and effort, and carries its profile and what picked it
- 2.6 `govkit/bin/lib/models.mjs`: `govkit models <plan>` lists each role with its profile, model and effort, and the ratings, the task line or the owner's choice (with its level) that decided it; task 5 adds the session's own line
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
Proof: `node --test --test-name-pattern "profile" tests/govkit/hand-packets.test.mjs` passes, and its output names the new case
Where: a worker

### 5. Which profile the session is on, said when it matters
Realizes: The ratings pick each role's profile
Read: `govkit/bin/lib/launch.mjs` (`usageOf`, `runJson`), `govkit/bin/lib/models.mjs`, `govkit/bin/lib/level.mjs` (`setFirstLook`, `finish`), `govkit/bin/lib/action.mjs` (the start of an action, near `usage0`), `govkit/bin/lib/inputs.mjs`, `tests/govkit/launch.test.mjs`, `tests/govkit/action-intent.test.mjs`
- 5.1 `govkit/bin/lib/launch.mjs`: the model and effort of the session at work are read from the launcher's record of it (Paseo: its Model and Thinking), else from pi's environment (`PI_PROVIDER` and `PI_MODEL`, which holds the model without its provider, and `PI_REASONING_LEVEL`), else not at all; both follow a change of model made inside the session
- 5.2 `govkit/bin/lib/models.mjs`: a session counts as at least a profile when it runs that profile's model, or a stronger profile's, at that one's effort or a higher one, the efforts ordered as the launcher orders them; a model read that no profile names counts as weaker; nothing read is "cannot tell"; the order of the efforts is one list in the kit (minimal, low, medium, high, xhigh, max, as Paseo lists them); a profile's model at a lower effort than any of its profiles is at least none of them; a model read with an effort that cannot be read is placed by exact match only
- 5.3 `govkit/bin/lib/action.mjs`: the start of planning names the intake profile the project sets (the strong planner when none) and says where the session stands against it; it stops nothing
- 5.4 `govkit/bin/lib/level.mjs`: after the first look, and after a rating is set, the output names the profile the work calls for, the session's, and what follows (stop and ask, carry on, or the cheaper planner can take it)
- 5.5 `tests/govkit/launch.test.mjs`: reading a session's model and effort
- 5.6 `tests/govkit/models.test.mjs`: placing a session on a profile
- 5.7 `tests/govkit/action-intent.test.mjs`: the comparison printed at the first look
- 5.8 `govkit/bin/lib/models.mjs`: `govkit models <plan>` ends with one line for the session at work: its model and effort, the profile it counts as, and the profile called for; this is the command an agent runs after it changed its session's model
Proof: `node --test --test-name-pattern "profile" tests/govkit/launch.test.mjs tests/govkit/models.test.mjs tests/govkit/action-intent.test.mjs` passes, and its output names the new cases
Where: a worker

### 6. The stop, the offer and handing planning on
Realizes: The ratings pick each role's profile
Read: `govkit/bin/lib/action.mjs` (the route check, `putToOwner`), `govkit/bin/lib/models.mjs` (`modelsSet`, `changeChoices`), `govkit/bin/lib/hand.mjs` (`UNITS`, `handRun`), `govkit/bin/lib/launch.mjs` (`startWorker`, `ensureWorkspace`), `govkit/bin/govkit.mjs`, `tests/govkit/check-route.test.mjs`, `tests/govkit/hand-packets.test.mjs`
- 6.1 `govkit/bin/lib/action.mjs`: once the work has ratings, the check before any ask to the owner in planning refuses while the session is weaker than the planner's profile by those ratings and no recorded choice of planner covers that profile; the refusal names the three choices, changing the session's model first, and the command that records the owner's answer; before the first look it refuses nothing
- 6.2 `govkit/bin/lib/models.mjs`: a choice of planner can be recorded once planning has started, before a plan is drafted, and keeps the profile that was called for when it was made; it covers that profile and every weaker one, and no stronger one
- 6.3 `govkit/bin/lib/action.mjs`: while the session is stronger than called for, and no recorded choice of planner covers the profile called for, the text put to the owner ends with one block offering the cheaper planner and the two ways to it, changing the session's model first; nothing is refused for it, and once the owner's answer is recorded (carry on included) the block is no longer added
- 6.4 `govkit/bin/lib/hand.mjs`: `govkit hand <name> --unit planning --brief <file>` starts one visible session on the planner's profile, in the change's workspace, titled for planning, with the brief as its first message; it is recorded, not waited for, and the first look stays for the new session
- 6.5 `govkit/bin/govkit.mjs`: the usage and help of the unit planning and `--brief`
- 6.6 `tests/govkit/check-route.test.mjs`: the stop and the offer, as the Tests section says for task 6
- 6.7 `tests/govkit/hand-packets.test.mjs`: handing planning on, as the Tests section says for task 6
Proof: `node --test --test-name-pattern "profile" tests/govkit/check-route.test.mjs tests/govkit/hand-packets.test.mjs` passes, and its output names the new cases
Where: a worker

### 7. The cards and the rules say who runs on what
Realizes: The ratings pick each role's profile; The owner chooses which model each role uses
Read: `govkit/bin/lib/render.mjs`, `tests/govkit/render.test.mjs`, `govkit/cards/planning.md`, `govkit/cards/execute.md`, `govkit/rules/ratings.md`, `govkit/rules/always.md`, `AGENTS.md`, `govkit/docs/placement.md`, and what tasks 2 to 6 built
- 7.1 `govkit/bin/lib/render.mjs`: a card's line names its role ("role: planner")
- 7.2 `govkit/cards/planning.md`: at the start and the first look, what the session does with the profile line: stop and ask the three choices when weaker, carry on and offer the cheaper planner at the next ask when stronger; changing the session's own model is named first and recommended, the agent makes the change itself with the launcher's tool where it has one and then runs `govkit models <plan>`, whose last line names the profile the session is on; a rating raised during the build is followed by no ask before acceptance, so there the agent stops on what `govkit level` prints; what a hand-on brief holds
- 7.3 `govkit/cards/execute.md`: tasks are handed by the profile each calls for
- 7.4 `govkit/rules/ratings.md`: a section on which profile each role runs on replaces "What this does not decide"; under the delivery review, a fresh reviewer runs on the planner's profile and never under the strong planner
- 7.5 `govkit/rules/always.md`: rule 6 says the session that starts planning owns the change to the end unless it hands the planning on with the kit's command, after which the new session owns it
- 7.6 `AGENTS.md`: the block of the kit's rules is rendered again from the changed rule (`node govkit/bin/render.mjs --static`), and the rule on delegating names profiles for judgment and final wording in place of a model
- 7.7 `tests/govkit/render.test.mjs`: the case of the Tests section for task 7
Proof: `node govkit/bin/check-cards.mjs && node --test tests/govkit/render.test.mjs` passes
Where: a worker, on Fable 5.2 at medium effort, named on the hand-over: the owner's choice for tasks that write cards, rules and final wording

### 8. The guides and this repository's own settings
Realizes: The ratings pick each role's profile; The owner chooses which model each role uses
Read: `govkit/docs/hand-over.md`, `govkit/docs/ratings-policy.md`, `govkit/docs/action-command.md`, `govkit/docs/install-and-update.md` ("Choosing models"), `govkit/design.md`, `govkit/trace.md`, `govkit/needs.md`, `govkit.yaml`, `govkit/docs/placement.md`, `govkit/standards/documentation.md`, research entries 18, 23 and 24, the comparison's table (task 1), and what tasks 2 to 7 built
- 8.1 `govkit/docs/hand-over.md`: the six profiles, setting one for the host or a project, the order of what wins, handing planning on, and that the live check is a role outside the profiles
- 8.2 `govkit/docs/ratings-policy.md`: the decisions with the evidence and its strength, the weakest place, the comparison's table and what it decided
- 8.3 `govkit/docs/action-command.md`: `govkit models`, the unit planning, the `Profile:` line
- 8.4 `govkit/design.md`: the word profile
- 8.5 `govkit/trace.md`: the new requirement and the changed scenario "Nothing chosen" mapped to their parts
- 8.6 `govkit/needs.md`: what the cards now ask of the commands (the profile line, the hand of planning)
- 8.7 `govkit.yaml`: holds no `intake` line in this change: the kit on the main branch, which governs this change, refuses a setting it does not know, so the line is added after the merge; `AGENTS.md` does not name an intake setting either
- 8.8 `govkit/docs/install-and-update.md`: "Choosing models" names `profiles` and `intake` beside `models`, for a project and for the host
Proof: `node govkit/bin/check-cards.mjs` passes and `git diff main -- govkit.yaml` prints nothing
Where: a worker, on Fable 5.2 at medium effort, named on the hand-over: the owner's choice for tasks that write rules, documents and final wording

### 9. A live trial of the stop and the offer
Realizes: The ratings pick each role's profile
Read: `tests/scratch-trial/README.md`, `tests/scratch-trial/seed-example.mjs`, `tests/TESTING.md` (the slow lane), what tasks 2 to 8 built
- 9.1 (no file): a scratch project with the changed kit, set up as the scratch trial says except for the launcher: the runs go through Paseo, in a workspace made for the trial, with a settings folder of their own (`XDG_CONFIG_HOME`) so that this host's role lines do not win over the pick, so that the session's model can be read and a hand-on starts a real session; at most 10 dollars for both runs
- 9.2 (no file): one session on a weaker profile than its request calls for: it stopped before any ask and gave the three choices, the session's own model first; on the answer to change the model it changed it itself and the kit named its new profile; the answer was recorded with the owner's words
- 9.3 (no file): one session on a stronger profile: it went on, its next ask offered the cheaper planner, and a hand-on started one session on that profile, which took the planning over
- 9.4 (no file): every session the trial started is archived, its workspace is archived and the scratch folder is removed
- 9.5 new: `govkit/audit/profiles-live-trial.md`: the trial's log with its commit, cost and what each run showed, as the slow-lane record asks; what it found is filed as follow-ups
Proof: the log names, for each run, the commands that showed the stop or the offer, the session's model before and after the change, and the session the hand-on started, read from the scratch project's records and from Paseo; `paseo ls` shows no session of the trial left
Where: here: it is the slow-lane trial the testing guide gives to the planning session, and it is judged from what the agents did
