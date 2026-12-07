# How work is rated, and what the ratings decide

For the owner, and for whoever changes this scheme later. It holds the
policy in one place: how a piece of work is rated, what each rating means
for how the work is governed, and each decision behind it with its reason
and what was rejected.

It binds nothing. What the kit guarantees is in the requirements of the
capability `proportion` and of `authority`, `review`, `research`,
`owner-approvals`, `planning` and `completion` (`capabilities/`). What an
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

**Who rates, and when.** The session that plans the work rates it, never
the worker that will carry it out.

1. *The first look*, when planning starts for a request: an educated guess
   from the owner's intent and from what the repository, its history and
   its follow-ups show. The owner is told it in one line, marked as a first
   guess.
2. *At the ask* the ratings are firm: the parts affected are listed, reach
   is rated from that list and risk from the way chosen. The ask shows the
   three ratings, a reason for each, and a line "After your yes: …". The
   owner's yes covers the ratings.
3. *After the yes* an agent may only raise a rating, with its reason; what
   the higher rating calls for is done before the work goes on, and the
   next ask or report names the raise. A rating that looks too high stays
   until the owner lowers it. The owner may set any rating with a word, at
   any time, and may say that a piece of work takes the simple path.

## What the ratings decide

**The path.** Work rated low for risk, low for openness, and low or middle
for reach is simple work and takes the simple path. So does work the owner
says takes it, for the scope they name; its ratings stay as rated. All
other work is beyond the simple path.

| | Simple work | Work beyond the simple path |
|---|---|---|
| The asks | one: the item (what is wanted, why it is the least, the exact text of any requirement it changes), the parts affected, the tasks, the ratings, and what a yes does | what is wanted; the plan, with the ratings and what follows; acceptance at the end |
| Review of the plan | none: the owner sees the tasks in the one ask | by a fresh reviewer, before any task is carried out; when openness is middle or high the reviewer also judges whether the research is enough and whether a better way exists |
| Research | the list of parts affected and of the project's own evidence that was read | the same list, and beyond the repository as far as the lower of openness and risk says: low, nothing; middle, a short look for established practice; high, the alternatives compared from outside sources, or new evidence |
| The record | the item, a plan of three parts (ratings, parts affected, tasks), the evidence, the review of the delivery, the cost | the item, the full plan, its review, the evidence, the review of the delivery, the acceptance, the cost |
| Who checks the result | the planning session; it also asks whether the result stayed within its listed parts, its ratings and every requirement the item did not name | the planning session |
| The end | merged on the one yes when the review of the delivery has no open finding and the project's check passed; then a report | merged on the owner's acceptance |

On either path a fresh session reviews the delivery in place of the
planning session when risk is rated high, when the planning session carried
out the tasks itself, when the mechanical check has a flag, or when the
change is too large to read in the planning session's context.

**What stops simple work for the owner.** Besides a question only the owner
can answer and a third round of findings: a rating rises so that the work
no longer fits the simple path (its plan is then reviewed by a fresh
reviewer before more is built, and the owner accepts at the end); a finding
cannot be settled within what the owner approved; or the work would make
untrue a requirement its item did not name.

**What is outside the scheme.** Operational work, which uses what the
project can already do and changes none of it, and read-only work are done
on the owner's word, with no item, no plan and no ratings.

**A plan from before the ratings**, which holds a `Review:` line, is read
wholly as it was approved.

## The decisions, with their reasons

The evidence is in two research entries of the project's research record:
entry 18 (outside practice, and thirteen pieces of this project's own work
rated after the fact) and entry 20 (where the review level was set, read
and acted on in the kit). Entry 18 read the 2015 Amazon shareholder letter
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
  their briefs, and the one ask now shows the owner the tasks.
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
  first guess or the parts affected are not listed.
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
  beyond it; openness middle or high; the item holds requirement text).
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

- **Choice:** the one ask says that a yes has the work built, checked,
  merged and published as the project's policy says. Completion then
  merges with no second ask and prints a report. Follow-ups the work
  offered do not hold the merge; the next ask about what is wanted puts
  them to the owner.
- **Why:** a second ask, for acceptance or for follow-ups, is the cost the
  simple path exists to remove; the review of the delivery, the project's
  check and a merge that can be reverted are what stand in its place.
- **Rejected:** keeping follow-ups without asking. Only the owner keeps or
  drops one.

### A raise brings what it calls for, and rewrites nothing the owner approved

- **Choice:** work raised off the simple path has its plan reviewed by a
  fresh reviewer before more is built and ends with the owner's
  acceptance; the plan keeps the sections the owner approved. A finding
  that needs more than was approved, or a requirement made untrue that the
  item did not name, goes back to the owner on a new ask.
- **Why:** the steps a higher rating calls for are done before more is
  built, and the stop that already exists for a changed plan serves.
- **Rejected:** having the planner add the missing sections first, which
  would change an approved plan with no approval; a special stop for simple
  work.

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

## Not decided here

- Which model each role runs on, by the ratings: the wanted item
  `profiles-follow-the-ratings`. Until it is built nothing checks the
  strength of the session that rates.
- A review of the plan before the owner's approval, and wanted items folded
  into the plan as its first section.
- A yes for particular risky actions (deleting, publishing, writing into
  another project), and work whose result a person reads or uses.
