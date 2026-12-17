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

**Who rates, and when.** The session taking the request rates only the
item or items proposed to start now at the end of Phase 1, after context,
clarification, proportionate research and item shaping. It gives a separate
reason for risk, openness and reach before the ask; queued items need not
be rated yet. The planner firms the ratings from the parts affected before
recording or asking on a plan. On simple work this follows the one yes; the
report gives the firm ratings. In-place work keeps the recorded Phase 1 look.

After a yes, an agent may raise a rating with its reason, and the new steps
run before work continues; the next ask or report names the raise. Only the
owner may lower a rating or choose the simple path, without changing the
underlying ratings.

## What the ratings decide

**The path.** Work rated low for risk, low for openness, and low or middle
for reach is simple work and takes the simple path. So does work the owner
says takes it, for the scope they name; its ratings stay as rated. All
other work is beyond the simple path.

**The four ways.** Each path divides in two, and the way says who plans
the work, who checks it and where the owner is asked. Every way starts
with one ask about what is wanted, which shows the Phase 1 ratings with reasons and
ends by naming the way and when the owner next hears of the work. Nothing
is built before the owner's yes: on the simple path the yes to what is
wanted, beyond it the yes to the plan.

| | Work done in place | Simple work | A plan with a design choice | A plan with no design choice |
|---|---|---|---|---|
| Which work | simple work rated low on all three, marked in Phase 1: an edit to wording or to the value of a setting, in one or two files on the project's list of files safe to edit in place, that changes no requirement | all other simple work | beyond the simple path, openness middle or high | beyond the simple path, openness low: its risk or reach is what puts it there |
| The asks | one, about what is wanted: the item whole, the Phase 1 ratings with reasons, each known action that needs a yes, and what a yes does | the same one ask; it shows no parts and no tasks | what is wanted; the plan, before its review, with the decisions that are the owner's first; acceptance at the end | what is wanted; the plan, once, after its review, with what the review found and what was corrected; acceptance at the end |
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

**Who runs on what.** A slot (profile) is a provider (default `pi`), a model
and an effort (`thinking`). The kit defines three difficulty tiers (`low`,
`medium`, `high`), each naming an explicit `planner` and `reviewer` pair,
alongside two worker profiles (`cheap-executor` and `executor`), and ships a
default for each: `cheap-executor` (Haiku 5.5, medium), `executor` (Sonnet
5.5, medium), `low.planner` (Opus 5.5, low), `low.reviewer` (Opus 5.5,
medium), `medium.planner` (Opus 5.5, medium), `medium.reviewer` (Fable 5.2,
low), `high.planner` (Fable 5.2, low), and `high.reviewer` (Fable 5.2,
medium). The ratings pick the slot for each role; a choice the owner names for
a role wins over the pick.

Openness and reach alone pick the difficulty tier (`max(openness, reach)`);
risk governs whether reviews and owner acceptance happen, never model strength:

| Openness | Reach low | Reach middle | Reach high |
|---|---|---|---|
| low | `low` | `medium` | `high` |
| middle | `medium` | `medium` | `high` |
| high | `high` | `high` | `high` |

| Role | Runs on |
|---|---|
| The planner | `<tier>.planner` (`low.planner`, `medium.planner`, or `high.planner`) |
| The plan's reviewer | a fresh session on `<tier>.reviewer` (`low.reviewer`, `medium.reviewer`, or `high.reviewer`) |
| The delivery review | `<tier>.planner`, whether in the planner's own context or in a fresh session (work done in place is checked by the session that did it, on the model it is on) |
| A task | `executor` by default, or the slot its `Profile: <slot>: <reason>` line names: `cheap-executor` for small mechanical work whose proof a command runs, or any tier slot (`low.planner` through `high.reviewer`) named with a reason |
| Research | `executor` |
| Work with no ratings | the `low` tier (`low.planner` for the planner and delivery reviewer, `low.reviewer` for the plan reviewer), and `executor` for the worker |
| Taking in a request | whatever session the owner starts, with no `intake` setting, warning or comparison |

The session that writes the plan is compared directly against `<tier>.planner`:
a change's planner from its start, and a main session after the Phase 1 ratings
when it does the work in place or no planner can be started. A session matches
on the same provider, model and effort, counts as stronger on the same provider
and model at a strictly higher effort, and counts as weaker on any lower effort
or any different provider or model. When weaker, it stops and asks the owner:
change the session's model (recommended), hand the planning on, or carry on
(recorded for that tier and lower tiers; raising ratings to a higher tier asks
again). When stronger, it carries on and offers the slot's lower effort at its
next ask. A main session whose change goes to a planner, simple work included,
is not compared: the kit starts the planner on `<tier>.planner` at the owner's
yes to what is wanted, and the Phase 1 ask names the tier, `<tier>.planner`,
its provider, model and effort, and the ratings that picked it. How to set
tiers, workers and profile sets, and the order of what wins, is in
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

Historical decisions and dated trial observations below describe the policy
at the time; the current rating timing is given above and supersedes them.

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
  Phase 1 ratings with reasons and each known action that needs a yes, and no parts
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

These came with the wanted items `profiles-follow-the-ratings` (the plan
`profiles`) and `difficulty-model-pairs`. The evidence is
in five research entries: entry 18 (two replays on our own record), entry 23
(outside measurements of effort and of model size, with each source's
strength), entry 24 (where the model is decided in the kit), and entries 358
and 359 (how multi-provider profile sets, tier pairings and intake settings
behaved across the kit and its projects). Two checks were made on this host, a
comparison of two executors and a check of the effort setting; both are below.

How strong the evidence is, in the words used below: **the vendor's own**
is Anthropic's published figures from its own benchmarks, which it calls
directional; **one study** is a single outside paper with a small sample;
**a blog** is an independent benchmark of one run per cell; **our own
record** is entry 18 or a check below, one run per cell unless it says
otherwise. No source measures plan writing, and none proves these rules
for our own work.

### Read this first: low and medium effort were not told apart on this host

In the kit's defaults, two planner/reviewer pairs differ only in effort on the
same model: `low.planner` and `low.reviewer` (Opus 5.5 at low and at medium;
`medium.planner` is also Opus 5.5 at medium), and `high.planner` and
`high.reviewer` (Fable 5.2 at low and at medium). The rule that every tier's
plan reviewer steps up in capability over its planner rests, in the `low` and
`high` defaults, on that effort difference being real.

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
  open doubt. Until a later check separates them, read low against medium
  effort within one model as a difference the kit asks for and has not seen
  arrive. Pairs that cross models (`medium.planner` on Opus 5.5 to
  `medium.reviewer` on Fable 5.2, and `cheap-executor` on Haiku to `executor`
  on Sonnet) and host sets that step up to `high` effort do not depend on it.
- **To settle it:** a paired replay of a plan review at low and at medium,
  as entry 18 did, judged by known faults found; or the same token count
  on a problem hard enough that high and low differ widely.

### Explicit difficulty pairs and two worker profiles, set in the settings

- **Choice:** three difficulty tiers (`low`, `medium`, `high`), each naming an
  explicit `planner` and `reviewer` slot (`<tier>.planner`, `<tier>.reviewer`),
  plus two worker profiles (`cheap-executor`, `executor`), configured in
  `tiers:` and `workers:` blocks (and optional `profile_sets:` / `active_set:`)
  across the kit, host and project files, the narrowest winning for `provider`,
  `model` and `thinking` separately. Work with no ratings defaults to the `low`
  tier. A file may change a slot's provider, model or effort, and may not add
  or remove a tier or slot.
- **Why:** an earlier linear ladder of planner and architect rungs left one
  middle rung unused by ratings, jumped medium-difficulty plan reviews straight
  to the costliest slot, made the highest tier review itself on the same model
  and effort, and forced a linear rank across mixed models and providers in
  `profile_sets`. Explicit `planner`/`reviewer` pairs per difficulty tier let
  every tier (including `high`) pair its planner with a distinct stronger
  reviewer, keep `medium` plan reviews proportionate (`medium.reviewer` instead
  of `high.reviewer`), and need no cross-provider ranking. Defaulting unrated
  work (such as Phase 1 research or legacy plans without ratings) to `low`
  avoids paying higher-tier defaults before work is rated.
- **Evidence:** entry 23 found the model/effort tiers supported or left
  undecided by published benchmarks, with small and uneven gains above medium
  effort in the kit defaults (Opus 5.5 from medium to high: 2.5 points more
  solved for 38% more cost per task); entries 358 and 359 showed how mixed-model
  host `profile_sets` fit explicit pairs cleanly.
- **Rejected:** a linear ladder across planner and architect rungs (forces
  cross-model ranking and either skips a rung or makes the top tier review
  itself on the same model and effort); flat dot-keys (`low.planner`, …) in
  settings files (repeats tier names and mixes workers with planning pairs);
  tiers or slots a project can add (the rating rule would have no place for
  them); a legacy fallback shim for removed config keys (hides stale settings
  instead of refusing unreadable choices).

### One rule picks, and a model the owner names wins

- **Choice:** `pickTier` and `pickSlot` give each role's slot from the ratings
  and, for a task, its `Profile:` line in the plan. The resolver calls it when
  the owner has named nothing for that role. A role named for the host, the
  project, the change or one hand-over wins, as before.
- **Why:** every hand-over goes through one resolver (entry 24), so no agent
  chooses a model and no second path exists. The requirement that the owner
  chooses each role's model keeps every override level it gave.
- **Rejected:** the agent reading a table and passing the model on each
  hand-over (the pick would rest on every agent reading it right, and a cheaper
  model is where that goes wrong); dropping role overrides in favour of tier
  slots only (would silently undo role choices the owner made).

### Difficulty tier follows openness and reach, while risk governs review presence

- **Choice:** openness and reach alone pick the difficulty tier as
  `max(openness, reach)`: `low` when both are low (or unrated), `medium` when
  the higher is middle, and `high` when either is high. Risk governs whether
  plan review, fresh delivery review and owner acceptance happen, and never
  changes the difficulty tier or model strength.
- **Why:** openness (how open-ended the problem is) and reach (how many coupled
  parts the change touches) measure the reasoning and coordination difficulty of
  planning and reviewing the design. Risk measures the reversibility and blast
  radius of a mistake: the kit answers high risk with independent process gates
  (plan review off the simple path, a fresh delivery review session, and owner
  acceptance), rather than escalating a well-specified, one-part high-risk edit
  to the costliest model tier. Low effort holds on well-specified, bounded work
  (`low` tier) and drops on open, far-reaching work (`medium` and `high`
  tiers).
- **Evidence:** the vendor's own: Opus 5.5 at low solved 87.4% of
  well-specified, test-checked coding tasks against 92.8% at medium, and on
  three of four sets of open work scored 13 to 34 points under medium (3 under
  on the fourth). Our own record: eight of twelve rated pieces of work had been
  planned on the costliest model when only three needed the highest tier; in
  one replay the strongest model at low effort did not plan better than a mid
  model at medium. The evidence is indirect.
- **Rejected:** risk raising the difficulty tier or moving the reviewer up a
  tier when risk is high (conflates governance gates with reasoning difficulty
  and overpays on bounded high-risk changes; kept separate unless paired
  replays show high-risk misses caused by tier capability rather than missing
  review).

### Plan review pairs with the tier's reviewer; delivery review uses the tier's planner

- **Choice:** a fresh plan review runs on `<tier>.reviewer` (`low.reviewer`,
  `medium.reviewer`, or `high.reviewer`), and a delivery review — whether in the
  planner's own context or in a fresh session — runs on `<tier>.planner`
  (`low.planner` when unrated). In the kit defaults and host profile sets,
  every tier's `reviewer` steps up over its `planner` (higher effort on the
  same model, or the next model up): `low.reviewer` (Opus 5.5, medium) steps up
  from `low.planner` (Opus 5.5, low), `medium.reviewer` (Fable 5.2, low) steps
  up from `medium.planner` (Opus 5.5, medium), and `high.reviewer` (Fable 5.2,
  medium) steps up from `high.planner` (Fable 5.2, low).
- **Why:** plan review is the design gate before code is written, where a
  stronger fresh reader catches architectural and scope faults cheaply without
  either leaving `low` plan review at low effort or jumping `medium` plan
  review straight to `high.reviewer`. Delivery review checks built work against
  an already approved or reviewed plan and the mechanical delivery check
  (`govkit deliver-check`, which runs every task's proof and the project's
  check in an isolated snapshot), so running fresh delivery review on
  `<tier>.planner` gives a fresh context at the tier's own planning capability
  without paying `<tier>.reviewer` rates twice.
- **Evidence:** one study, preregistered for Opus 5.5 (arXiv 2611.33639; 90
  agent-written patches, 55 of them wrong): a reviewer at low effort accepted
  67% of the wrong patches against 45% at high, and nearly all of the gain came
  from low to medium (11 more of the 55 caught; medium to high added 1). Opus
  at low was beaten by Haiku at high. Our own record: in one replay of a plan
  review the same model found eight of eight known faults at medium and five at
  low, and a mid model at medium found three. The study is on code patches, not
  plans, and each replay is one run.
- **Rejected:** `high` plan review on the same model and effort as
  `high.planner` (no capability step up at the top tier); `medium` plan review
  jumping straight to `high.reviewer` (overpays on medium work); escalating
  every fresh delivery review to `<tier>.reviewer` when mechanical proof
  execution already verifies the tasks.

### The reviews follow the tier the ratings call for

- **Choice:** `<tier>.reviewer` and `<tier>.planner` are picked from the plan's
  openness and reach ratings in the repository, not from whichever model the
  planning session happened to run on.
- **Why:** it can be read from the repository at any time and is the same on
  every host. A planner running on a weaker model by the owner's choice still
  gets the review its ratings call for, and a stronger session does not raise
  the cost of every review after it.
- **Evidence:** one study (arXiv 2610.01471) found a top-tier reviewer of
  another model family not significantly better than a fresh session of the
  author's own model, and a lightweight reviewer no better than the author's
  own check in the same session; the reviewer's capability mattered. It
  supports a fresh reviewer at least as capable as the planner, and does not
  show that a different model family is required.
- **Rejected:** recording the planning session's own model and deriving review
  slots from it: a second record to keep.

### A task runs on the executor, and the plan may name another slot

- **Choice:** one optional line on a task, `Profile: <slot>: <reason>`.
  Tasks default to `executor`; `cheap-executor` is used for small mechanical
  work whose proof a command runs; any tier slot (`low.planner` through
  `high.reviewer`) may be named with a reason when a task needs judgment,
  recommendations or final wording. Tasks naming different slots are handed
  separately.
- **Why:** one line and one check against the eight canonical slots serve all
  cases, while keeping mechanical execution on `cheap-executor` gated on a
  command-run proof.
- **Evidence:** the vendor's own: Haiku 5.5 suits work "with checkable outputs"
  and falls short on complex agentic coding; at low and medium effort it
  sometimes reports a change as done with no check run. A blog's benchmark:
  every failed run of 30, on every model size, claimed it was done. So the
  proof must be run by a command, never taken from the worker's word. Our own
  comparison, below.
- **Rejected:** separate `mechanical` and `judgment` flags alongside a third
  slot field: three forms for one fact. (Bounded cold retries in the execution
  loop — one retry and one escalation from `cheap-executor` to `executor` on
  `Verify: command`, and zero retries on tier slots — are documented in
  `docs/hand-over.md`, "The execution loop".)

**The comparison (2026-12-07).** Four small follow-ups, each a fix with a
named proof, were each carried out once on `cheap-executor` (Haiku 5.5,
medium) and once on `executor` (Sonnet 5.5, medium), from the same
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

- **What it decided.** The line on mechanical work stays as planned:
  `cheap-executor` for small mechanical work whose proof a command runs. The
  rule was written before the runs: the line would change only if a Haiku
  proof failed or a reading found a fault that the Sonnet run did not
  have. All four Haiku proofs passed and no such fault was found.
- **What else it showed.** Haiku took about twice the turns on the two
  tasks that needed a search of the code, wrote a little more code, and
  cost about a tenth: $0.03 against $0.31 for the four.
- **Its strength.** Four pairs, one run each, on well-specified tasks with
  a named proof. It says nothing about tasks that are not, and it can show
  only a large difference.

### The session that plans is placed directly against its slot, never by ranking models

- **Choice:** the kit reads the session's provider, model and effort from the
  launcher, else from the session's environment, and compares them directly
  against the single `<tier>.planner` slot the work calls for. The session
  counts as `matching` on the same provider, model and effort, `stronger` on
  the same provider and model at a strictly higher effort, and `weaker` on any
  lower effort or any different provider or model. When the session's model or
  effort cannot be read, the kit names the slot called for and stops nothing.
- **Why:** effort order within one provider and model (`minimal` through `max`)
  is well-defined without maintaining an artificial rank across providers or
  model families. A session on a different model or provider than
  `<tier>.planner` stops and asks the owner instead of guessing cross-model
  strength; a host that reports no session model is not blocked on every
  command.
- **Rejected:** linear ranking across all eight slots or across model families
  (breaks when `profile_sets` mix providers or models across tiers); requiring
  an exact effort match (would stop a higher-effort session on the right model
  as weaker); letting the agent declare its own slot.

### A weaker session stops, a higher-effort one offers, and changing the model comes first

- **Choice:** once ratings exist, a planning session counted as `weaker` than
  `<tier>.planner` can put nothing to the owner (or record an unasked plan)
  until the owner has chosen: change the session's model, hand the planning on,
  or carry on. The answer is recorded with their words as their choice of
  `planner` for the change, keeping the `<tier>.planner` slot called for when
  it was made so it covers that difficulty tier and any lower tier (`low <
  medium < high`); raising a rating to a higher tier asks the owner again. A
  `stronger` session (same provider and model at strictly higher effort) is
  refused nothing; its next ask offers the slot's lower effort or handing
  planning on. In both, changing the session's own model is named first and
  recommended, and the agent makes the change itself where the host has a tool
  for it.
- **Why:** the session most likely to skip a prose-only stop is the weaker one,
  so the stop sits in the route checks. Changing the model keeps what the
  session has learned; handing on starts from a brief. An answer given for
  `low` or `medium` work does not cover `high` work.
- **Evidence:** our own record, once: a planning session was switched from Opus
  to Fable 5.2 between two turns on the owner's yes; Paseo's record and the
  session's environment both showed the new model on the next turn. The live
  trial log is `audit/profiles-live-trial.md`.
- **Rejected:** stopping before Phase 1 ratings exist, before the session knows
  what tier the work calls for; refusing every command while weaker (would stop
  reading and research, which harm nothing); an extra stop for a higher-effort
  session (an interruption just to lower effort on the right model); the kit's
  command changing the model itself (Paseo's CLI changes only effort, not model
  across every host).
- **A gap to know:** the refusal is in the check before an ask or `plan
  written` in planning. A rating raised during the build is followed by no such
  planning route before acceptance unless it leaves the simple path, so there
  the stop rests on what `govkit level` prints and on the planning card.

### A main session is not compared with the planner's slot

Added with `work-has-one-place-and-owner` (the plan `one-place-and-owner`) and
simplified with `difficulty-model-pairs` (which removed the `intake` setting).

- **Choice:** intake runs on whatever session the owner starts, with no
  `intake` profile setting in `govkit.yaml` and no profile warning or
  comparison at `start planning`. For work that goes to a planner — all work
  except work done in place, on a host that can start a session — the intake
  session is not compared with `<tier>.planner` at Phase 1 ratings or at either
  yes to what is wanted ("approve and plan now" or "approve and stop"). Phase 1
  ratings name the tier and `<tier>.planner` slot the planner will start on,
  and the ask about what is wanted names that tier, slot, provider, model,
  effort and the ratings that picked it. The comparison holds only for the
  session that writes the plan (or makes an in-place edit): the started
  planner, or the intake session when it marks work `in-place` or when no
  planner can be started.
- **Why:** the kit starts a dedicated planner on `<tier>.planner` at the
  owner's yes to what is wanted, and the owner reads and approves the item
  whole at that ask. An advisory `intake` setting added configuration surface,
  stopped nothing, and printed warnings on sessions that never wrote a plan;
  removing it lets the owner start intake on any session without noise.
- **Evidence:** none measured directly for Phase 1 rating quality across
  models; beyond the simple path, the fresh plan reviewer independently rates
  risk, openness and reach and flags any under-rating.
- **Rejected:** keeping an advisory `intake` setting in `govkit.yaml` (unused
  by routing and noisy when switching active profile sets or starting from
  different sessions); comparing the intake session against `<tier>.planner` at
  the Phase 1 yes when a dedicated planner is about to start on that slot.
- **What the four ways added:** on two ways no ask comes before the plan is
  written (simple work, and a plan with no design choice). The started planner
  is still held there: `plan written` is refused (`planner-weaker`) if its
  session does not match `<tier>.planner` at that effort or higher.
- **A gap to know:** the intake session gives the Phase 1 ratings that pick the
  simple path and `<tier>.planner`. If an intake session under-rates work onto
  the simple path, no plan reviewer sees it; the started `low.planner` firms
  the ratings from `Parts affected` before recording the plan and raises them
  off the simple path when the parts or openness call for it.

### Planning can be handed on, one way

- **Choice:** one command (`govkit hand <plan> --unit planning --brief <file>`)
  starts one visible session on `<tier>.planner` with a brief as its first
  message. It is not waited for and returns nothing; the new session owns the
  change to its end. Since the kit starts a change's planner at the yes to what
  is wanted, this is the way on for a change that is already being planned.
- **Why:** a session offered a lower-effort slot or asked to move off a weaker
  model needs a single governed command to hand ownership on, so every planner
  session is started through the kit and visible in the workspace.
- **Rejected:** a worker packet and return entry (a planner reports to the
  owner, not to the session that handed it on); keeping every change on the
  intake session that first took the request.

### The weakest place

Simple work is rated `low` tier (`low.planner`, Opus 5.5 at low effort in the
kit defaults), has no plan review, and is checked by its own planner, in its
own context, on `low.planner` unless high risk, a planner-executed task, a
mechanical-check flag or size sends the delivery review to a fresh session
(which also runs on `low.planner`, in a fresh context). Since the four ways the
owner does not see its tasks before the build either.

- **What stands against it:** each task's proof and the project's check are run
  by `govkit deliver-check` in code, not taken on trust. High risk, a task done
  in the planning session, a mechanical-check flag or size over
  `review.fresh_delivery_over_lines` requires a fresh delivery-review session.
  The delivery review checks the result against the approved item before
  checking it against the planner's tasks, and the report names the tasks done.
- **Why it is accepted:** simple work is rated low for risk and for openness,
  and an extra review session on every small reversible change is the cost the
  simple path exists to remove.
- **What would change it:** a simple change that passed its mechanical check
  and `low.planner` delivery review and was later found wrong in a way a
  higher-effort reviewer would have caught.

A second place to watch: `low` and `medium` plan reviews run on `low.reviewer`
and `medium.reviewer` rather than `high.reviewer`. Each is still a fresh
session stronger than its tier's planner (`low.reviewer` at medium effort vs
`low.planner` at low; `medium.reviewer` on Fable 5.2 vs `medium.planner` on
Opus 5.5 in the kit defaults), and the owner can override any role for a host,
a project or a change.

### How these rules can be checked later

Routine records will not settle them: the tier follows the ratings, so
comparing slots across tiers compares easy work with hard work, and at our
volume only large differences show (to tell a first-pass rate of 85% from one
of 90% takes about 690 tasks on each side; entry 23). The cheap design is a
paired replay, the same plan or delivery on two slots, as entry 18 did for
$1.41 to $3.40 a run.

## Not decided here

- Whether high risk should ever raise a review slot above its difficulty tier,
  and a measurement of these tier pairings by replaying finished plans and
  deliveries across two slots: kept as follow-ups.
- Automatic cross-provider strength ranking (session checks compare directly
  against the called-for slot's provider, model and effort).
- A separate writer for what is wanted, slots for work a person reads or uses,
  and custom tiers or slots added by a project.
- Wanted items folded into the plan as its first section.
- This project's own list of files safe to edit in place. The kit's
  documents are in `govkit/docs/`, which the default list does not cover.
- A yes for particular risky actions (deleting, publishing, writing into
  another project), and work whose result a person reads or uses.
