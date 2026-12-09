# How work is rated, and what the ratings decide

For the owner, and for whoever changes this scheme later. It holds the
policy in one place: how a piece of work is rated, what each rating means
for how the work is governed, and each decision behind it with its reason
and what was rejected.

It binds nothing. What the kit guarantees is in the requirements of the
capability `proportion` and of `authority`, `review`, `research`,
`owner-approvals`, `planning`, `completion` and `model-selection`
(`capabilities/`). What an
agent is given to rate and review by is the rule `govkit/rules/ratings.md`.
Where this guide and either of them differ, they stand and this guide is
wrong.

## How work is rated

Every piece of work that changes the project carries three ratings, each
low, middle or high, each with one line of reason.

| Rating | The question | Low | Middle | High |
|---|---|---|---|---|
| Risk | Can it be undone? Would a mistake be noticed at once? How much do the project's objectives stand to gain or lose on it being done well? The worst answer is the rating. | reverting undoes all of it, a check or the first use would show a mistake, and little rides on it | at least this when the work weakens or removes a check or a guard | always this when the work cannot be undone, or a mistake would affect other people, other projects, live data, money or anything published |
| Openness | How many workable answers does the problem allow, as the owner brings it? | one obvious answer | a few | many, or the problem itself is still to be defined |
| Reach | How many parts in use that depend on each other does the work touch, counted from the plan's list of parts affected? | one part | a few, or one part that others depend on | many, or a part that everything uses |

- Choosing an answer does not lower openness: it is the problem that is
  rated, not the plan.
- Removing what nothing uses adds no reach.
- Work that adds, changes or removes a requirement is rated by the same
  questions, asked of what that requirement governs.
- Neither urgency, nor small size, nor that the work would be cheaper,
  lowers a rating.

**Who rates, and when.** The session that takes the request gives the
first look and the session that plans the work makes the ratings firm,
never the worker that will carry it out.

1. *The first look*, when planning starts for a request: an educated guess
   from the owner's intent and from what the repository, its history and
   its follow-ups show. The owner is told it in one line, marked as a first
   guess. The ask about what is wanted shows it and names the way it gives.
2. *The ratings are firm once the parts affected are listed*: reach is
   rated from that list and risk from the way chosen. For a plan beyond the
   simple path that is before the owner is asked on the plan: the ask
   shows the three ratings, a reason for each, and a line "After your yes:
   …", and the owner's yes covers the ratings. For simple work it is after
   the owner's yes, when its planner has listed the parts: ratings that
   still fit the simple path need no ask, and the report gives them. Work
   done in place lists no parts and keeps its first look.
3. *Once the plan is recorded* an agent may only raise a rating, with its
   reason; what the higher rating calls for is done before the work goes
   on, and the next ask or report names the raise. A rating that looks too
   high stays until the owner lowers it. The owner may set any rating with
   a word, at any time, and may say that a piece of work takes the simple
   path.

## What the ratings decide

**The path.** Work rated low for risk, low for openness, and low or middle
for reach is simple work and takes the simple path. So does work the owner
says takes it, for the scope they name; its ratings stay as rated. All
other work is beyond the simple path.

**The four ways.** Each path divides in two, and the way says who plans
the work, who checks it and where the owner is asked. Every way starts
with one ask about what is wanted, which shows the first-look ratings and
ends by naming the way and when the owner next hears of the work. Nothing
is built before the owner's yes: on the simple path the yes to what is
wanted, beyond it the yes to the plan.

| | Work done in place | Simple work | A plan with a design choice | A plan with no design choice |
|---|---|---|---|---|
| Which work | simple work rated low on all three, marked at the first look: an edit to wording or to the value of a setting, in one or two files on the project's list of files safe to edit in place, that changes no requirement | all other simple work | beyond the simple path, openness middle or high | beyond the simple path, openness low: its risk or reach is what puts it there |
| The asks | one, about what is wanted: the item whole, the first-look ratings, each known action that needs a yes, and what a yes does | the same one ask; it shows no parts and no tasks | what is wanted; the plan, before its review, with the decisions that are the owner's first; acceptance at the end | what is wanted; the plan, once, after its review, with what the review found and what was corrected; acceptance at the end |
| Who plans | nobody: the session that took the request makes the edit | a planner of its own, started at the yes; it lists the parts, sets the ratings firm and writes the tasks | its planner, started at the yes to what is wanted | its planner, started at the yes to what is wanted |
| Review of the plan | none: there is no plan | none, and the tasks are not put to the owner | by a fresh reviewer, after the owner's yes and before any task is carried out; the reviewer also judges whether the research is enough and whether a better way exists | by a fresh reviewer, before the owner is asked |
| Research | none beyond the edit | the list of parts affected and of the project's own evidence that was read | the same list, and beyond the repository as far as the lower of openness and risk says: low, nothing; middle, a short look for established practice; high, the alternatives compared from outside sources, or new evidence | the same list; nothing beyond the repository, since openness is low |
| The record | the item; a plan that holds the ratings and the files changed; the owner's words; what the checks showed; the cost | the item, a plan of three parts (ratings, parts affected, tasks), the owner's yes to what is wanted, the evidence, the review of the delivery, the cost | the item, the full plan, its review, the evidence, the review of the delivery, the acceptance, the cost | the same |
| Who checks the result | the session, by the look or command it named; the kit, which compares the edit with the list and runs the project's check; no reviewer | the planner; it asks first whether the result is what the item asks for and nothing more, then whether its own tasks and listed parts stayed inside the item | the planner | the planner |
| The end | merged by the route that checked it; a report that shows the change itself | merged on the one yes when the review of the delivery has no open finding and the project's check passed; then a report | merged on the owner's acceptance | merged on the owner's acceptance |

On every way that has tasks a fresh session reviews the delivery in place
of the planner when risk is rated high, when the planner carried out the
tasks itself, when the mechanical check has a flag, or when the change is
too large to read in the planner's context.

**Work that outgrows its way moves up.** Work done in place that needs a
third file, a file off the list, code or a requirement goes to a planner
as simple work, and the owner is told. Simple work whose ratings rise
takes the way they now give: its plan is reviewed and put to the owner
before more is built. A plan of simple work that goes outside its item is
put to the owner before anything is built.

**Who runs on what.** A profile is a model and an effort. The kit names
six, weakest to strongest, and ships a default for each: cheap executor
(Haiku 5.5, medium), executor (Sonnet 5.5, medium), normal planner (Opus
5.5, low), strong planner (Opus 5.5, medium), normal architect (Fable 5.2,
low), strong architect (Fable 5.2, medium). The ratings pick the profile
for each role; a model the owner names for a role wins over the pick.

The planner follows openness and reach only:

| Openness | Reach low | Reach middle | Reach high |
|---|---|---|---|
| low | normal planner | normal planner | strong planner |
| middle | normal planner | strong planner | strong planner |
| high | strong planner | strong planner | strong architect |

| Role | Runs on |
|---|---|
| The plan's reviewer | the strong planner for a normal planner's plan; the strong architect for every other plan |
| A fresh reviewer of the delivery | the planner's profile; the strong planner when the planner is the normal planner |
| A task | the executor; the profile its `Profile:` line names, with a reason: the cheap executor for small mechanical work whose proof a command runs, the normal planner for work that needs judgment, or any other |
| Research | the executor |
| Work with no ratings | the strong planner; the strong architect for the plan review; the executor |
| Taking in a request | the profile the project names as `intake`, else the strong planner; it is said to the session and stops nothing |

The session that writes the plan is compared with the planner's profile: a
change's planner from its start, and a main session from the first look on
when it does the work in place or no planner can be started. On a weaker profile it
stops and asks the owner: change the session's model (recommended), hand the
planning on, or carry on. On a stronger one it carries on and offers the
cheaper planner at its next ask. A main session whose change goes to a
planner, simple work included, is not compared: the kit starts the planner
on that profile at the owner's yes to what is wanted.
How to set a profile, and the order of what wins, is in
`docs/hand-over.md`, "Models".

**What stops simple work for the owner.** Besides a question only the owner
can answer and a third round of findings: its plan would go outside what
the item says, or into what it lists as not included (the plan is put to
the owner before anything is built); a rating rises so that the work no
longer fits the simple path (its plan is then reviewed by a fresh reviewer
and approved by the owner before more is built, and the owner accepts at
the end); a finding cannot be settled within what the owner approved; or
the work would make untrue a requirement its item did not name.

**What is outside the scheme.** Operational work, which uses what the
project can already do and changes none of it, and read-only work are done
on the owner's word, with no item, no plan and no ratings.

**A plan from before the ratings**, which holds a `Review:` line, is read
wholly as it was approved.

## The decisions, with their reasons

The evidence for the decisions in this section is in two research entries
of the project's research record: entry 18 (outside practice, and thirteen pieces of this project's own work
rated after the fact) and entry 20 (where the review level was set, read
and acted on in the kit). The decisions on the four ways, at the end of
this section, name their own entries (62 to 66). Entry 18 read the 2015 Amazon shareholder letter
on one-way and two-way doors, ITIL 4 change enablement, Ship / Show / Ask,
DORA on change approval, Anthropic on agent autonomy and on building
agents, the Knight Institute's levels of autonomy, and the Google SRE
workbook on canarying.

### Three factors, three tiers

- **Choice:** risk, openness and reach, each low, middle or high.
- **Why:** every outside source keys the handling of a change on how
  permanent a mistake is and on what it affects beyond the work itself;
  several also on how quickly a mistake shows, on how uncertain the work
  is, and on dependencies. None uses more than three working tiers. Rated
  this way after the fact, ten of our own thirteen pieces of work would
  have been handled as they needed.
- **Rejected:** keeping the three review levels and picking one from the
  ratings. One word cannot tell apart the review's questions, the research,
  the record's sections and who checks the result.

### Risk asks three questions and has two floors

- **Choice:** the worst of three answers is the rating; weakening a check
  or a guard is at least middle; harm that cannot be undone or falls
  outside the project is high.
- **Why:** the misses on our own record were changes that fail silently,
  rated low because a revert would fix them. The question whether a
  mistake would show, and the floor for a weakened check or guard, are
  there for that kind of work. The second floor is the point on which
  every outside source agrees: how permanent a mistake is, and what it
  affects beyond the work itself.
- **Rejected:** size in lines as a measure of risk. On our record it
  misled both ways.

### Reach is counted in parts, not lines

- **Choice:** reach counts the parts in use that depend on each other, from
  a list the plan must hold; removing what nothing uses adds none.
- **Why:** nearly every finding that mattered on our record sat where two
  parts meet, or in a part the plan did not name. The largest batch by
  lines, unused code removed, had no mistake.
- **Rejected:** counting changed lines. Where parts meet predicted the
  mistakes on our record, and line counts did not.

### Every plan lists the parts affected

- **Choice:** one bullet for each part (its path, what changes there, what
  uses it) and a last bullet for the project's own evidence that was read.
  A task may not touch a file outside the list.
- **Why:** the mistakes sat in parts the plan did not name; a list a
  command can compare with the tasks is the cheapest guard, and reach is
  rated from it.
- **Rejected:** making the table "What changes where" required in its
  place. That table is what the owner corrects, often a schema or an
  outline, and a full list of paths would crowd the ask.

### Direct work becomes the simple path, inside the kit

- **Choice:** every piece of work that changes the project is rated and has
  a wanted item and a plan; the lightest is the simple path.
- **Why:** direct work left no record and ran out of the owner's sight, and
  which of the two ways a piece of work got was decided by habit. The
  direct batches themselves were cheap to correct. Their mistakes came from
  their briefs. The one ask showed the owner the tasks for that reason at
  first; it now shows the item alone, and the review of the delivery reads
  the result against that item ("The yes to simple work covers the item,
  not a plan", below).
- **Rejected:** keeping direct work outside the kit and rating governed
  work only.

### Simple work has no plan review, and the planner no longer reviews its own plan

- **Choice:** a plan beyond the simple path is always first reviewed by a
  fresh reviewer; simple work has no plan review at all.
- **Why:** on our record a fresh plan review earned its cost wherever six
  or more parts were touched or anything outside the project was affected:
  work that its ratings for reach and risk keep off the simple path. The planner's own
  check of its plan found nothing there that a fresh one did not; that
  rests on two changes only, and the decision is the owner's. Outside,
  DORA found that more approval from outside the team did not lower
  failure rates.
- **Rejected:** an in-context plan review for middle ratings.

### A fresh session reviews the delivery when risk is high

- **Choice:** high risk is a fourth reason for a fresh review of the
  delivery, beside the planning session having done the tasks, a flag from
  the mechanical check, and size.
- **Why:** a fresh delivery review earned its cost only where the delivered
  parts depended on each other or the harm could not be undone. A second
  fresh review after a small correction found nothing, so the planning
  session checks a correction itself.
- **Rejected:** a second fresh review after each correction. On our record
  it found nothing.

### Research follows the lower of openness and risk

- **Choice:** the repository and the project's own evidence are always
  covered; beyond them the lower of the two ratings decides, and the start
  of planning says so in one line.
- **Why:** outside sources and new evidence are used only when both
  openness and risk are middle or high, so the lower of the two decides.
  Saying it at the start tells the agent before it spends anything.
- **Rejected:** judging the research only at the plan review: too late to
  save the cost.

### A first guess, then firm at the ask

- **Choice:** the first look is kept with the start of planning and decides
  which steps the agent is shown. No draft is refused for want of it; no
  ask is made without it, and no plan is asked while a rating is still a
  first guess or the parts affected are not listed. Simple work is asked
  on its first look, since its one ask comes before any plan; its planner
  makes the ratings firm afterwards.
- **Why:** the first look decides which steps the agent is shown, so it is
  needed before anything is drafted; reach and risk can be rated firmly
  only once the parts are listed and the way is chosen. Holding it at the
  ask, where every route already has a check, needs no new refusal.
- **Rejected:** refusing to draft before the first look. The check at the
  ask gives the same guarantee.

### An agent raises, only the owner lowers

- **Choice:** before the yes the planner sets each rating as the facts
  show. After it an agent's lower is refused, a raise is committed with its
  reason, and the owner's words set any rating. Each route compares the
  ratings with what they were at the approval, so a rating lowered by
  editing the plan is refused too.
- **Why:** a lower rating removes a review and an ask, and an agent has a
  reason of its own to want that: less work. A raise only adds care, so it
  needs no approval.
- **Rejected:** putting the ratings inside the approved text, so that every
  change of a rating needs a new approval. A raise would then stop for the
  owner each time.

### The owner's word for the simple path leaves the ratings true

- **Choice:** when the owner says work takes the simple path, their words
  are recorded as the reason for the path, and the ratings stay as rated.
- **Why:** the record keeps saying what the work was, for the next change
  and for whoever reads it, and a high risk still brings its fresh review
  of the delivery.
- **Rejected:** rewriting the ratings down to the simple path's limits. The
  record would say the work was low when it was not.

### One rule, in one place, read by everything

- **Choice:** one function turns the ratings into the path, the reviews,
  the research and the "After your yes" line, and every command asks it.
  Each step of a card and each section of a record says in its own text
  when it is due, from a short fixed list of conditions (the simple path;
  beyond it; openness middle or high; the item holds requirement text;
  and, for the four ways, done in place, asked before the review, reviewed
  before the ask).
- **Why:** the review level was read in about thirty places. One function
  can be tested for all 27 combinations of ratings, and what is due can be
  read, and changed, in the cards and templates alone.
- **Rejected:** a second, shorter card and record for simple work (two sets
  of text to keep true); conditions in free prose (a command cannot read
  them); a setting for where the simple path ends (the rule is fixed).

### Every piece of work has an item

- **Choice:** work on either path has a wanted item; an item may change no
  requirement, and then names the capability it serves. Each item says why
  it is the least that does what is wanted.
- **Why:** one kind of plan and one place for requirement text; every piece
  of work is in the list of wanted items, and a follow-up can be taken up
  by simple work.
- **Rejected:** a plan with no item for simple work.

### Simple work is merged on its one yes

- **Choice:** the one ask says that a yes has the work planned, built,
  checked, merged and published as the project's policy says. Completion then
  merges with no second ask and prints a report. Follow-ups the work
  offered do not hold the merge; the next ask about what is wanted puts
  them to the owner.
- **Why:** a second ask, for acceptance or for follow-ups, is the cost the
  simple path exists to remove; the review of the delivery, the project's
  check and a merge that can be reverted are what stand in its place.
- **Rejected:** keeping follow-ups without asking. Only the owner keeps or
  drops one.

### A raise brings what it calls for, and rewrites nothing the owner approved

- **Choice:** work raised off the simple path takes the way its ratings
  now give: its plan is reviewed by a fresh reviewer and approved by the
  owner before more is built, and it ends with the owner's acceptance. The
  yes to what is wanted is not an approval of that plan. A finding that
  needs more than was approved, or a requirement made untrue that the item
  did not name, goes back to the owner on a new ask.
- **Why:** the owner approved a small fix and no plan, and the work is no
  longer that. The steps a higher rating calls for are done before more is
  built.
- **Rejected:** telling the owner and going on to the end, which was the
  rule until the four ways: the owner then first saw the plan of work that
  had outgrown their yes when it was built. Having the planner add the
  missing sections first, with no review.

### Operational and read-only work is not rated

- **Choice:** work that changes nothing in the project needs no item and no
  plan.
- **Why:** without the line, running one existing command would need an
  item, a plan and a review.
- **Rejected:** rating such work. There is no plan to hold the ratings and
  nothing for a review to read.

### Plans from before the ratings are left as they are

- **Choice:** a plan with a `Review:` line is read wholly as before, and a
  follow-up's stored label "direct work" stays.
- **Why:** finished plans must stay readable, and an open change in a
  project must go on after an update exactly as it was approved.
- **Rejected:** rewriting old plans to ratings, which would change text the
  owner approved; renaming a label that every filed follow-up holds.

### Four ways, not two paths

Added with the wanted item `simple-work-approved-by-its-item`, as are the
six decisions after it. Their evidence is in research entries 62 to 66:
what the code did (62, 63, 65), this project's 18 finished plans with
their measured costs (63), six outside schemes (64) and the texts that
stated the two paths (66).

- **Choice:** each path divides in two. On the simple path, the smallest
  work is done in place by the session that took the request, and the rest
  goes to a planner of its own. Beyond it, a plan with a design choice is
  asked before its review, and a plan with none is reviewed before it is
  asked. One ask about what is wanted opens all four, and ends by naming
  the way.
- **Why:** the two paths put two things to the owner that they could not
  use. Simple work came with a task list, and larger work with a plan no
  reviewer had read, which the review then often changed. They also sent a
  two-line edit through a plan, a worker and a review, and had the session
  the owner talks to, the costliest one, plan all simple work. Each of the
  four ways removes one ask or one session and adds no stop. The first ask
  is the same for all work, so there is one thing to learn.
- **Rejected:** building only the first part (no task list in the simple
  ask), which leaves the two-line edit on the full path and the unreviewed
  plan in the owner's ask.

### The lowest way is a list the kit checks

- **Choice:** work is done in place only when all three ratings are low,
  its item changes no requirement, and the edit is to wording or to the
  value of a setting in one or two files that match a list in the
  project's settings. The session marks the work at the first look; the
  kit applies the test when the work is merged. It reads the list from the
  default branch as it stood before the edit, and refuses a file under the
  requirements folder, a file off the list and a third file. An edit that
  changes the list, the project's check or the publishing setting is never
  done in place, though the settings file may be on the list. The kit's
  default list is the read-me, the settings file and the text documents in
  the documents folder.
- **Why:** nobody but its author reads this work, so the test has to be
  one a command can apply. Entry 64 read six schemes that let some changes
  through with little or no review: ITIL 4's standard changes, Ship / Show
  / Ask, the Apache commit-then-review policy, the exemptions from a
  written design in Rust, Kubernetes and Python, Chromium's review rules
  and the Linux kernel's trivial patches. Five of the six set their lowest
  tier by a closed list of kinds of change or by a mechanical proof that
  the change is harmless, applied or owned by someone other than the
  author. Only Ship / Show / Ask leaves it to the author's judgment, and
  its own article names the cost: problems that sit unnoticed for weeks.
  None of the six uses size. Chromium's reviewless tier adds the reason
  for the last part of the choice: its bot may not also give an owner's
  approval, so that nobody both proposes a change and passes it. A list
  the edit could widen, or a check it could switch off, would be no gate.
- **Rejected:** the session's judgment alone (the one scheme that relies
  on it warns against it); a limit in changed lines (no scheme uses one,
  and "Risk asks three questions and has two floors", above, already
  rejects size as a measure); a default list that names the documents folder whole, which
  can hold scripts or a site's settings; leaving the settings file off the
  list, which would shut out the small change of a setting.
- **What it rests on:** six schemes, all for teams of people. None is for
  an agent working for one owner, and none reports how often its guard
  catches work that was rated too low.

### Work done in place is checked by its session and by the kit

- **Choice:** the session names, at the first look, the look or the
  command that will show the edit right. The closing route runs a named
  command and the project's check, and its report prints the change
  itself. No reviewer is started.
- **Why:** a second session costs more than a two-line edit. The second
  pair of eyes that matters here is the kit's own comparison with the
  list, and the owner sees the change in the report. A revert undoes it.
- **Rejected:** a reviewer on the cheapest profile for every such edit;
  letting such work ride the simple path with its one task done in the
  session, which would have the session the owner talks to run about a
  dozen commands and read three cards for two lines; a merge straight onto
  the default branch, since nothing in the kit merges without a change
  branch and a delivered item is read from that branch's merge.

### The yes to simple work covers the item, not a plan

- **Choice:** the one ask of simple work shows the item whole, the
  first-look ratings and each known action that needs a yes, and no parts
  and no tasks. At the yes a planner is started on the profile the ratings
  pick. It lists the parts, sets the ratings firm, writes the tasks and
  records them with no second ask. The words of the yes are written into
  the plan's own ledger as an approval of what is wanted, which claims no
  approval of the plan, and the merge reads them there.
- **Why:** the owner does not need the task list to decide, and the
  session they talk to reads no code, so it could not list the parts
  truthfully. The item's own "What changes" and "Not included" and the
  ratings are what bound the work. Planning on the main session was also
  the dear part: in the two simple changes on record it took $4.00 of
  $5.07 in one and $23.47 of $23.48 in the other (entry 63).
- **Rejected:** keeping the parts in the ask, which has the costliest
  session research the code first; a new ask once the planner has listed
  the parts, which is the second stop this removes; reading the yes from
  the governance ledger at the merge, which would leave a plan on the
  change's branch with no approval beside it.
- **What stands in its place:** nobody reviews the plan, so the review of
  the delivery asks first whether the result is what the item asks for and
  nothing more, and then whether the planner's tasks and listed parts
  stayed inside the item ("The weakest place", below).

### A plan of simple work outside its item comes back to the owner

- **Choice:** before it records its plan the planner compares it with the
  item: what the item says changes, and what it lists as not included. A
  plan that goes outside either is put to the owner with the plan's own
  ask, and nothing is built before their yes.
- **Why:** the owner approved the item and nothing else. It is the general
  rule, that a change to what the owner approved needs their approval,
  said for the one way on which no one else reads the plan.
- **Rejected:** a mechanical test of "outside the item". An item says what
  is wanted in words, and no command can compare a plan with it. So this
  rests on the planning card and on the review of the delivery, and is one
  of the moments the trial runs test.

### A plan with no design choice is reviewed before the ask

- **Choice:** for work beyond the simple path whose openness is low, the
  plan and its tasks are written and a fresh reviewer reviews them first.
  The owner is asked once, on the reviewed plan, and is told what the
  review found and what was corrected. Until that yes nothing is built and
  no rating can be lowered, and a no removes the branch. A plan with a
  design choice is still asked before its review.
- **Why:** of the 15 finished plans that had a plan review, 10 came back
  to the owner for a second approval after it (entry 63). Where no choice
  is open the owner has nothing to decide that a review could not change,
  so the first of those two asks told them little. A plan review cost
  between $0.82 and $13.58 on that record, which is what a no after the
  review wastes.
- **Why a design choice is asked first:** the outside sources that speak
  to the order (entry 64: PEP 1, the Rust and Kubernetes design processes,
  Ship / Show / Ask) put the discussion before the design is reviewed when
  choices are open. The reasons they give are saved rework, and reviewers
  who take the chosen answer as given.
- **How strong this is:** weak. No source read states that a
  decision-maker should be asked after the review when no choice is open;
  ITIL points the other way. Our own record cannot show how many second
  asks the new order removes, since every plan in it was approved before
  its review, and 15 of the 18 carry no openness rating. The decision is
  the owner's, on those 10 of 15.
- **How it is built:** the plan is saved on the change's own branch for
  its review, with no approval. "Reviewed, not yet approved" is read from
  the ledger, a passed review and no approval of the plan, and not from a
  mark of its own.
- **Rejected:** reviewing a plan from its drafts, so that nothing is saved
  before the yes: the reviewer and about 15 guards after it read what is
  saved on the branch, so it is a far larger change for the same result. A
  mark in the session's start record, which would be a second source
  beside the ledger. A second fresh review of every correction made before
  the ask: the planner checks its own correction, as after a revised plan,
  and a fresh reviewer reads it again only when more than half of the plan
  was replaced.

### The ask on a plan opens with the owner's decisions

- **Choice:** a decision in a plan may carry one more line, "Ask", with
  the question in the owner's words. The ask on the plan prints those
  decisions first, each with the choice recommended, the options rejected
  and the reason. Decisions without the line stay in the plan.
- **Why:** most decisions in a plan are the planner's, and printing all of
  them would bury the owner's.
- **Rejected:** printing every decision; a separate section for the
  owner's decisions, which would say each one twice.

Whether an agent that reads the cards keeps to its way is what no test of
the commands shows. The change that built the four ways ran a real agent
at the moments where each can go wrong; the log is
`audit/four-ways-trial.md`.

## Who runs on what: the decisions, with their evidence

These came with the wanted item `profiles-follow-the-ratings` (the plan
`profiles`). The evidence is in three research entries: entry 18 (two
replays on our own record), entry 23 (outside measurements of effort and
of model size, with each source's strength) and entry 24 (where the model
is decided in the kit). Two checks were made for this plan on this host, a
comparison of two executors and a check of the effort setting; both are
below.

How strong the evidence is, in the words used below: **the vendor's own**
is Anthropic's published figures from its own benchmarks, which it calls
directional; **one study** is a single outside paper with a small sample;
**a blog** is an independent benchmark of one run per cell; **our own
record** is entry 18 or a check below, one run per cell unless it says
otherwise. No source measures plan writing, and none proves these rules
for our own work.

### Read this first: low and medium effort were not told apart on this host

Two pairs of profiles differ only in effort: the normal and the strong
planner (Opus 5.5 at low and at medium), and the normal and the strong
architect (Fable 5.2 at low and at medium). The rules that no plan is
reviewed at low effort, and that a fresh delivery review is never under
the strong planner, rest on that difference being real.

Before anything was built, the effort the kit sets was checked for a sign
that it reaches the model. Nothing reports the effort a model got, so the
check counted the reasoning tokens each run used. The rule was written
before the runs: the effort counts as arriving when every medium run used
more reasoning than every low run, or the medium runs used at least half
as much again on average. Run on 2026-12-07 through Paseo (pi, the
`claude-bridge` provider), three runs each, no tools.

| Problem | Model | Low | Medium | High |
|---|---|---|---|---|
| a logic puzzle | Opus 5.5 | 717, 766, 777 | 757, 874, 882 | not run |
| a logic puzzle | Fable 5.2 | 665, 696, 736 | 679, 681, 682 | not run |
| a harder counting problem | Opus 5.5 | 1400, 1409, 2525 | 1361, 1539, 1627 | 1523, 1778, 1903 |
| a harder counting problem | Fable 5.2 | 1252, 1270, 1278 | 1278, 1282, 1312 | 1400, 1547, 1674 |

- **The result.** By the rule the sign is absent for low against medium,
  on both models and on both problems. On the first problem Opus used 11%
  more reasoning at medium on average and Fable 5.2 no more; on the second
  Fable 5.2 used 2% more. All eighteen answers to the second problem were
  right.
- **What does show.** High effort differs on Fable 5.2: every high run
  used more reasoning than every low and every medium run, 22% more on
  average. So the setting has some effect. The bridge's code passes the
  kit's level to the model's `effort` setting (`pi-claude-bridge` 0.12.0),
  so the setting is sent.
- **What it may mean.** Either the two problems were too easy to separate
  low from medium, or on this host the two efforts do not differ in
  practice. The check cannot tell which.
- **What the owner decided.** To build as planned and record this as an
  open doubt. Until a later check separates them, read "normal" against
  "strong" within one model as a difference the kit asks for and has not
  seen arrive. The profiles of different models (Haiku, Sonnet, Opus,
  Fable 5.2) do not depend on it.
- **To settle it:** a paired replay of a plan review at low and at medium,
  as entry 18 did, judged by known faults found; or the same token count
  on a problem hard enough that high and low differ widely.

### Six named profiles, set in the settings

- **Choice:** six names in a fixed order, each a model and an effort, in a
  `profiles` block of the three settings files that exist (the kit's, the
  host's, the project's), the narrowest winning for the model and for the
  effort separately. A file may change a profile, not add or remove one.
- **Why:** it is the shape and the precedence the role settings already
  have. A name between the rule and the model lets the owner change the
  model for a kind of work in one line, and lets the rule stay fixed.
- **Evidence:** entry 23 found the six defaults supported or left
  undecided by what is published, and none contradicted. No profile is at
  high effort or above: the vendor's own figures show small and uneven
  gains above medium (Opus 5.5 from medium to high: 2.5 points more solved
  for 38% more cost per task).
- **Rejected:** a new settings file; profiles a project can add (the pick
  would have no place for them); picks written as a table in the settings
  (a rule the owner fixed would become a setting someone can break).

### One rule picks, and a model the owner names wins

- **Choice:** one function gives each role's profile from the ratings and,
  for a task, its line in the plan. The place that already decides a
  role's model calls it when the owner has named nothing for that role. A
  role named for the host, the project, the change or one hand-over wins,
  as before.
- **Why:** every hand-over already went through one resolver (entry 24),
  so no agent chooses a model and no second path exists. The requirement
  that the owner chooses each role's model keeps every choice it gave.
- **Rejected:** the agent reading a table and passing the model on each
  hand-over: the pick would rest on every agent reading it right, and a
  cheaper model is where that goes wrong. Dropping the role choices in
  favour of profiles only: it would silently undo settings the owner made.

### The planner follows openness and reach, and not risk

- **Choice:** the normal planner when both are low or one is middle and
  the other low; the strong architect when both are high; the strong
  planner otherwise.
- **Why:** low effort holds on well-specified work and fails on open work,
  and the pick keeps open and far-reaching work off the low-effort
  planner.
- **Evidence:** the vendor's own: Opus 5.5 at low solved 87.4% of
  well-specified, test-checked coding tasks against 92.8% at medium, and
  on three of four sets of open work scored 13 to 34 points under medium
  (3 under on the fourth). Our own record: eight
  of twelve rated pieces of work were planned on the strongest model, and
  by the ratings three needed it; in one replay the strongest model at low
  effort did not plan better than a mid model at medium. The evidence is
  indirect. Outside schemes that pick a model key on whether the result
  can be checked, on the size of the context and on the cost of a miss;
  none keys on these two ratings.
- **Rejected:** risk picking the planner, or moving the reviewer up a step
  when risk is high. The cost of a miss is the criterion every process
  source uses and the pick does not see it; the evidence for the step is
  our own record only, so it is kept as a follow-up.

### No review at low effort

- **Choice:** a plan is reviewed by the strong planner when its planner is
  the normal planner, and by the strong architect otherwise. A fresh
  session that reviews a delivery runs on the planner's profile, and on
  the strong planner when the planner is the normal planner. The normal
  architect takes in requests, and plans when the session that took one in
  carries on; it reviews nothing.
- **Why:** a review at low effort misses too much to be the last check.
- **Evidence:** one study, preregistered for Opus 5.5 (arXiv 2611.33639;
  90 agent-written patches, 55 of them wrong): a reviewer at low effort
  accepted 67% of the wrong patches against 45% at high, and nearly all of
  the gain came from low to medium (11 more of the 55 caught; medium to
  high added 1). Opus at low was beaten by Haiku at high. Our own record:
  in one replay of a plan review the same model found eight of eight known
  faults at medium and five at low, and a mid model at medium found three.
  The study is on code patches, not plans, and each replay is one run.
  This is also the decision that most depends on the effort arriving
  (above).
- **Rejected:** the delivery check on the planner's own profile in every
  case, as first planned: for a normal planner that is a review at low
  effort, the one cell the evidence contradicted. A reviewer always one
  profile above the planner: it would put the plan review of
  strong-planner work on the normal architect, at low effort.

### The reviews follow the profile the ratings call for

- **Choice:** the reviewer's profile is counted from the planner's profile
  by the ratings, read from the plan, not from the model the planning
  session happened to be on.
- **Why:** it can be read from the repository at any time and is the same
  on every host. A planner on a weaker model by the owner's choice still
  gets the review its work calls for, and a stronger session does not
  raise the cost of every review after it.
- **Evidence:** one study (arXiv 2610.01471) found a top-tier reviewer of
  another model family not significantly better than a fresh session of
  the author's own model, and a lightweight reviewer no better than the
  author's own check in the same session; the reviewer's capability
  mattered. It supports a fresh reviewer at
  least as strong as the planner, and does not show that a different model
  is needed.
- **Rejected:** recording the planning session's own model and counting
  from it: a second record to keep.

### A task runs on the executor, and the plan may name another profile

- **Choice:** one optional line on a task, `Profile: <name>: <reason>`.
  The cheap executor for small mechanical work whose proof a command runs;
  the normal planner for work that needs judgment; any other profile with
  its reason. Tasks of different profiles are handed separately.
- **Why:** one line and one check serve all three cases, and the planner
  judges only one thing: is the work mechanical, with a proof a command
  runs.
- **Evidence:** the vendor's own: Haiku 5.5 suits work "with checkable
  outputs" and falls short on complex agentic coding; at low and medium
  effort it sometimes reports a change as done with no check run. A blog's
  benchmark: every failed run of 30, on every model size, claimed it was
  done. So the proof must be run by a command, never taken from the
  worker's word. Our own comparison, below.
- **Rejected:** two marks (`mechanical`, `judgment`) and a third form for
  other profiles: three forms for one fact. Retrying a failed task on a
  stronger profile: the vendor's figures support it where failures can be
  detected, and it is left out of this change.

**The comparison (2026-12-07).** Four small follow-ups, each a fix with a
named proof, were each carried out once on the cheap executor (Haiku 5.5,
medium) and once on the executor (Sonnet 5.5, medium), from the same
commit and the same task text, in throwaway copies. Each proof was run by
a command after the session ended. Nothing was merged.

| Task | Model | Proof exit | What a reading found | Turns | Time | Cost |
|---|---|---|---|---|---|---|
| a test file for the settings reader | Haiku | 0 (8 tests) | sound; reported a misleading comment, changed no code | 4 | 17 s | $0.004 |
| same | Sonnet | 0 (10 tests) | sound; reported an unreachable refusal, changed no code | 3 | 17 s | $0.058 |
| `govkit models` names the host file | Haiku | 0 | correct; one helper exported for its test | 4 | 24 s | $0.006 |
| same | Sonnet | 0 | correct; helper kept private | 4 | 19 s | $0.068 |
| card line names the first look | Haiku | 0 | correct; a new option threaded through, 20 lines | 10 | 36 s | $0.012 |
| same | Sonnet | 0 | correct; a flag on the existing value, 10 lines | 5 | 17 s | $0.084 |
| refusal says how an item is drafted | Haiku | 0 | correct, and adds a caveat it found in the code, which was not verified | 11 | 42 s | $0.011 |
| same | Sonnet | 0 | correct | 7 | 30 s | $0.098 |

- **What it decided.** The line on mechanical work stays as planned: the
  cheap executor for small mechanical work whose proof a command runs. The
  rule was written before the runs: the line would change only if a Haiku
  proof failed or a reading found a fault that the Sonnet run did not
  have. All four Haiku proofs passed and no such fault was found.
- **What else it showed.** Haiku took about twice the turns on the two
  tasks that needed a search of the code, wrote a little more code, and
  cost about a tenth: $0.03 against $0.31 for the four.
- **Its strength.** Four pairs, one run each, on well-specified tasks with
  a named proof. It says nothing about tasks that are not, and it can show
  only a large difference.

### The session that plans is placed by effort, never by ranking models

- **Choice:** the kit reads the session's model and effort from the
  launcher, else from the session's environment. The session counts as at
  least a profile when it runs that profile's model at that effort or a
  higher one. A model no profile names counts as weaker. When nothing can
  be read, the kit says so, names the profile called for, and stops
  nothing.
- **Why:** only efforts are ordered, which every provider already does, so
  a session at a higher effort than its profile is never stopped as
  weaker. An unknown model planning unasked is the case the stop exists
  for; a host that reports nothing should not stop on every piece of work.
- **Rejected:** an exact match of model and effort; a ranking of model
  families (a table to maintain for a rare case); the agent declaring its
  own profile (the weaker session is the one that would get it wrong).

### A weaker session stops, a stronger one offers, and changing the model comes first

- **Choice:** from the first look on, a session weaker than the planner's
  profile can put nothing to the owner until the owner has chosen: change
  the session's model, hand the planning on, or carry on. The answer is
  recorded with their words as their choice of planner for the change, and
  covers the profile called for when it was given and every weaker one. A
  stronger session is refused nothing; its next ask carries the offer of
  the cheaper planner. In both, changing the session's own model is named
  first and recommended, and the agent makes the change itself where the
  host has a tool for it.
- **Why:** the session that would skip a stop it is only told about is the
  weaker one, so the stop sits in the one check every ask already runs. A
  change of model keeps what the session has learned; a hand-on starts
  from a brief. An answer given for simpler work is not an answer for
  harder work.
- **Evidence:** our own record, once: the session that planned this change
  was changed from Opus to Fable 5.2 between two turns on the owner's yes;
  Paseo's record and the session's environment both showed the new model
  on the next turn. Whether a real agent stops, asks and hands on is for
  the plan's live trial to show; its log is `audit/profiles-live-trial.md`.
- **Rejected:** a stop before the first look (in a project that takes
  requests in on an architect it would stop most sessions before they know
  what the work is); refusing every command while weaker (it would stop
  reading and research, which harm nothing); a stop of its own for a
  stronger session (one more interruption to save money on work that is
  already safe); the kit's command changing the model (Paseo's command
  line changes only the effort, so the kit would promise what it cannot do
  on every host).
- **A gap to know:** the refusal is in the check before an ask in
  planning. A rating raised during the build is followed by no such ask
  before acceptance, so there the stop rests on what `govkit level` prints
  and on the planning card.

### A main session is not compared with the planner's profile

Added with the wanted item `work-has-one-place-and-owner` (the plan
`one-place-and-owner`); it narrows the decision above.

- **Choice:** for work that goes to a planner, which since the four ways
  is all work but work done in place, on a host that can start a session,
  the main session that takes the request is not compared with the
  planner's profile: not at the first look, and not at either yes to what
  is wanted, "approve and plan now" or "approve and stop". The first look
  names the profile the planner will start on, and the ask about what is
  wanted says it to the owner with its model, its effort and the ratings
  that picked it. The comparison stays for the session that writes the
  plan: the planner, from its start, and a main session when it does the
  work in place, when the host cannot start a session, or when the place or
  the planner's profile cannot be had, so that it will carry on as the
  planner itself.
- **Why:** the kit starts the planner on the profile the ratings call for,
  so the stop put a question to the owner whose answer was already given.
  What the main session writes is the item, which the owner reads and
  approves, and it is told the project's intake profile for that. After
  "approve and stop"
  the plan is written by a planner started later, on its profile too.
- **Evidence:** none measured. It rests on the rule above, that the
  session that writes the plan is the one that must be strong enough.
- **Rejected:** keeping the check at the yes (the owner chose against it
  when asked);
  leaving the planner's model out of the ask until simple work has its own
  planner (the same ask would be reworked twice).
- **What the four ways added:** on two ways no ask comes before the plan
  is written (simple work, and a plan with no design choice). The planner
  is still held there: `plan written` is refused for a session weaker than
  the planner's profile, which is all that keeps such a plan from being
  written on too weak a model.
- **A gap to know:** the main session still gives the first look, which
  picks the planner's profile. A weak main session that rates low starts a
  normal planner. It is the gap named under "The profile that takes in
  requests", and the plan review judges the ratings.

### Planning can be handed on, one way

- **Choice:** one command starts one visible session on the planner's
  profile with a brief as its first message. It is not waited for and
  returns nothing; the new session owns the change to its end. The
  always-on rule that one session owns a piece of work names it. Since the
  kit starts a change's planner at the yes to what is wanted, this is the
  way on for a change that is already being planned.
- **Why:** a session told that the work can go to a cheaper planner needs
  a way to send it, and every session is started through the kit and can
  be seen. A planner reports to the owner, not to the session that started
  it.
- **Rejected:** a packet and a result, as for a worker; letting the first
  session always carry on (this repository takes requests in on an
  architect, so nearly all its work would still be planned on the
  strongest models).

### The profile that takes in requests

- **Choice:** a project names it (`intake`); without the line it is the
  strong planner. It is advice: the session is told where it stands
  against it, and nothing is stopped before the first look.
- **Evidence:** none direct. No source measures the rating of work at low
  effort; our own misses were silent failures rated low. The session that
  is compared also rates the work itself, so a weak session that rates low
  is never found weak. The plan review of this change noted it, and the
  item asks no more.

### The weakest place

Simple work is planned at low effort (the normal planner), has no plan
review, and is checked by its own planner, in its own context, at that
same low effort, which is where a review misses most. Since the four ways
the owner does not see its tasks either.

- **What stands against it:** each task's proof and the project's check
  are run by a command, not judged. A flag from the mechanical check, high
  risk or size sends the check of the delivery to a fresh session, which
  is at least on the strong planner. The check of the delivery reads the
  result against the item the owner approved before it reads it against
  the planner's own tasks, and the report names the tasks done.
- **Why it is accepted:** simple work is rated low for risk and for
  openness, and a second session for each piece is the cost the simple
  path exists to remove.
- **What would change it:** a simple change that passed its own check and
  was later found wrong in a way a medium-effort reading would have seen.

A second place to watch: a normal planner's plan is reviewed on a weaker
model than before this change (the strong planner, where every plan was
reviewed on the strong architect's model). The reviewer is still fresh,
stronger than the planner and not at low effort, and the owner can name a
reviewer for a host, a project or a change.

### How these rules can be checked later

Routine records will not settle them: the profile follows the rating, so
comparing profiles across ratings compares easy work with hard work, and
at our volume only large differences show (to tell a first-pass rate of
85% from one of 90% takes about 690 tasks on each side; entry 23). The
cheap design is a paired replay, the same plan or delivery on two
profiles, as entry 18 did for $1.41 to $3.40 a run.

## Not decided here

- Whether risk moves a reviewer up a profile, and a measurement of these
  rules by replaying finished plans and deliveries on two profiles: kept
  as follow-ups.
- A separate writer for what is wanted, profiles for work a person reads
  or uses, profiles a project adds, and retrying a failed task on a
  stronger profile or a higher effort.
- Wanted items folded into the plan as its first section.
- This project's own list of files safe to edit in place. The kit's
  documents are in `govkit/docs/`, which the default list does not cover.
- A yes for particular risky actions (deleting, publishing, writing into
  another project), and work whose result a person reads or uses.
